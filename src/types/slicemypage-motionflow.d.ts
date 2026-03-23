declare module "@slicemypage/motionflow" {
  type RepeatMode = "top" | "bottom" | "both";

  type RollerOptions = {
    from?: number;
    duration?: number;
    once?: boolean;
    repeat?: RepeatMode;
    trigger?: string;
  };

  type InitOptions = {
    roller?: RollerOptions;
  };

  const MotionFlow: {
    init: (options?: InitOptions) => void;
    roller: {
      refresh: () => void;
    };
  };

  export default MotionFlow;
}
