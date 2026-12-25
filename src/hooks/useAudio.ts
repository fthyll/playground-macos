export interface HTMLAudioState {
  volume: number;
  playing: boolean;
}

export interface HTMLAudioProps {
  src: string;
  autoReplay?: boolean;
}

export function useAudio(props: HTMLAudioProps) {
  // one Audio element per mount; `new Audio()` in the render body re-fetched the mp3 every render
  const ref = useRef<HTMLAudioElement | null>(null);
  if (!ref.current) ref.current = new Audio(props.src);
  const element = ref.current;

  const [state, setState] = useState<HTMLAudioState>({
    volume: 1,
    playing: false
  });

  const playingRef = useRef(state.playing);
  playingRef.current = state.playing;

  const controls = {
    play: (): Promise<void> | void => {
      const el = ref.current;
      if (el) {
        setState((s) => ({ ...s, playing: true }));
        return el.play();
      }
    },

    pause: (): Promise<void> | void => {
      const el = ref.current;
      if (el) {
        setState((s) => ({ ...s, playing: false }));
        return el.pause();
      }
    },

    toggle: (): Promise<void> | void => {
      const el = ref.current;
      if (el) {
        const promise = playingRef.current ? el.pause() : el.play();
        setState((s) => ({ ...s, playing: !playingRef.current }));
        return promise;
      }
    },

    volume: (value: number): void => {
      const el = ref.current;
      if (el) {
        value = Math.min(1, Math.max(0, value));
        el.volume = value;
        setState((s) => ({ ...s, volume: value }));
      }
    }
  };

  useEffect(() => {
    const handler = () => {
      if (props.autoReplay) controls.play();
    };

    element.addEventListener("ended", handler);
    return () => {
      element.removeEventListener("ended", handler);
    };
  }, [props.autoReplay]);

  useEffect(() => {
    const el = ref.current!;

    if (!el) return;

    setState({
      volume: el.volume,
      playing: !el.paused
    });
  }, [props.src]);

  return [element, state, controls, ref] as const;
}
