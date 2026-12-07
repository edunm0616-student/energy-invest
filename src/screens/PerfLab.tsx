import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  FlatList,
  StyleSheet,
  Platform,
} from 'react-native';
import { colors } from '../theme';

const COUNT = 1000;
const ITEM_H = 72;

type Mode = 'scrollview' | 'flatlist';

type Result = {
  mode: Mode;
  mountMs: number;
  fps: number;
  worstMs: number;
  droppedPct: number;
};

type Row = {
  id: string;
  title: string;
  subtitle: string;
  value: string;
};

const DATA: Row[] = Array.from({ length: COUNT }, (_, i) => ({
  id: 'row-' + i,
  title: 'Asset ' + (i + 1),
  subtitle: (Math.random() * 20).toFixed(1) + '% returns in ' + (3 + (i % 9)) + ' months',
  value: (Math.random() * 4).toFixed(3),
}));

function Item({ item }: { item: Row }) {
  return (
    <View style={styles.item}>
      <View style={styles.thumb} />
      <View style={styles.itemText}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemSub}>{item.subtitle}</Text>
      </View>
      <Text style={styles.itemValue}>{item.value}</Text>
    </View>
  );
}

export default function PerfLab({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<Mode>('flatlist');
  const [runKey, setRunKey] = useState(0);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<Result[]>([]);

  const scrollRef = useRef<any>(null);
  const startAt = useRef(0);
  const mountedAt = useRef(0);
  const didMount = useRef(false);
  const frames = useRef<number[]>([]);
  const lastFrame = useRef(0);
  const rafId = useRef<any>(null);
  const scrollTimer = useRef<any>(null);
  const stopTimer = useRef<any>(null);

  const teardown = useCallback(() => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    if (scrollTimer.current) clearInterval(scrollTimer.current);
    if (stopTimer.current) clearTimeout(stopTimer.current);
    rafId.current = null;
    scrollTimer.current = null;
    stopTimer.current = null;
  }, []);

  useEffect(() => teardown, [teardown]);

  const start = () => {
    teardown();
    didMount.current = false;
    frames.current = [];
    lastFrame.current = 0;
    startAt.current = performance.now();
    mountedAt.current = 0;
    setRunning(true);
    setRunKey((k) => k + 1);
  };

  const sampleFrame = useCallback(() => {
    const now = performance.now();
    if (lastFrame.current > 0) frames.current.push(now - lastFrame.current);
    lastFrame.current = now;
    rafId.current = requestAnimationFrame(sampleFrame);
  }, []);

  const finish = useCallback(() => {
    teardown();
    const deltas = frames.current;
    const avg = deltas.length ? deltas.reduce((a, b) => a + b, 0) / deltas.length : 0;
    const worst = deltas.length ? Math.max(...deltas) : 0;
    const dropped = deltas.length
      ? (deltas.filter((d) => d > 20).length / deltas.length) * 100
      : 0;
    const mountMs = mountedAt.current ? mountedAt.current - startAt.current : 0;
    setResults((prev) => [
      {
        mode,
        mountMs: Math.round(mountMs),
        fps: Math.round((avg ? 1000 / avg : 0) * 10) / 10,
        worstMs: Math.round(worst * 10) / 10,
        droppedPct: Math.round(dropped * 10) / 10,
      },
      ...prev,
    ]);
    setRunning(false);
  }, [mode, teardown]);

  const onContentSizeChange = useCallback(() => {
    if (didMount.current || !running) return;
    didMount.current = true;
    mountedAt.current = performance.now();

    rafId.current = requestAnimationFrame(sampleFrame);
    lastFrame.current = performance.now();

    let y = 0;
    scrollTimer.current = setInterval(() => {
      y += 28;
      if (y > COUNT * ITEM_H) y = 0;
      scrollRef.current?.scrollTo?.({ y, animated: false });
    }, 16);

    stopTimer.current = setTimeout(finish, 3000);
  }, [finish, running, sampleFrame]);

  const rows = useMemo(() => DATA, []);

  const list =
    mode === 'scrollview' ? (
      <ScrollView
        key={'sv-' + runKey}
        ref={scrollRef}
        onContentSizeChange={onContentSizeChange}
        showsVerticalScrollIndicator={false}
        style={styles.viewport}
      >
        {rows.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </ScrollView>
    ) : (
      <FlatList
        key={'fl-' + runKey}
        ref={scrollRef}
        data={rows}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <Item item={item} />}
        getItemLayout={(_, index) => ({ length: ITEM_H, offset: ITEM_H * index, index })}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
        removeClippedSubviews
        onContentSizeChange={onContentSizeChange}
        showsVerticalScrollIndicator={false}
        style={styles.viewport}
      />
    );

  return (
    <View style={styles.screen}>
      <View style={styles.head}>
        <Pressable onPress={onClose} hitSlop={12}>
          <Text style={styles.back}>Close</Text>
        </Pressable>
        <Text style={styles.title}>Perf Lab</Text>
        <Text style={styles.platform}>{Platform.OS}</Text>
      </View>

      <Text style={styles.note}>
        {COUNT} rows, 72pt each, identical item component in both modes.
      </Text>

      <View style={styles.toggleRow}>
        {(['flatlist', 'scrollview'] as Mode[]).map((m) => (
          <Pressable
            key={m}
            onPress={() => setMode(m)}
            style={[styles.toggle, mode === m && styles.toggleOn]}
          >
            <Text style={[styles.toggleText, mode === m && styles.toggleTextOn]}>
              {m === 'flatlist' ? 'FlatList' : 'ScrollView'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={start} style={[styles.run, running && styles.runBusy]}>
        <Text style={styles.runText}>
          {running ? 'Running 3s scroll…' : 'Run test'}
        </Text>
      </Pressable>

      <View style={styles.results}>
        {results.length === 0 ? (
          <Text style={styles.empty}>No runs yet.</Text>
        ) : (
          results.slice(0, 6).map((r, i) => (
            <View key={i} style={styles.resultRow}>
              <Text style={styles.resultMode}>{r.mode}</Text>
              <Text style={styles.resultCell}>{r.mountMs}ms mount</Text>
              <Text style={styles.resultCell}>{r.fps}fps</Text>
              <Text style={styles.resultCell}>{r.worstMs}ms worst</Text>
              <Text style={styles.resultCell}>{r.droppedPct}% drops</Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.viewportWrap}>{list}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, paddingTop: 56, paddingHorizontal: 16 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { color: colors.textMuted, fontSize: 15, fontWeight: '600' },
  title: { color: colors.text, fontSize: 17, fontWeight: '700' },
  platform: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  note: { color: colors.textMuted, fontSize: 12, marginTop: 10 },
  toggleRow: { flexDirection: 'row', marginTop: 12, gap: 8 },
  toggle: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#15171A',
    borderWidth: 1,
    borderColor: '#23272B',
  },
  toggleOn: { backgroundColor: '#1E3A2B', borderColor: '#2F6B4B' },
  toggleText: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  toggleTextOn: { color: '#8CE0B0' },
  run: {
    marginTop: 10,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#2F6B4B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  runBusy: { opacity: 0.6 },
  runText: { color: '#EAF6EE', fontSize: 14, fontWeight: '700' },
  results: { marginTop: 10, minHeight: 24 },
  empty: { color: colors.textMuted, fontSize: 12 },
  resultRow: { flexDirection: 'row', gap: 10, paddingVertical: 2 },
  resultMode: { color: colors.text, fontSize: 11, fontWeight: '700', width: 68 },
  resultCell: { color: colors.textMuted, fontSize: 11 },
  viewportWrap: {
    flex: 1,
    marginTop: 10,
    marginBottom: 24,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#111',
  },
  viewport: { flex: 1 },
  item: {
    height: ITEM_H,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1C1C1E',
  },
  thumb: { width: 44, height: 44, borderRadius: 10, backgroundColor: '#243026' },
  itemText: { flex: 1, marginLeft: 10 },
  itemTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
  itemSub: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  itemValue: { color: '#8CE0B0', fontSize: 13, fontWeight: '700' },
});
