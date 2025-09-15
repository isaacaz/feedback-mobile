import * as React from "react";
import { GestureResponderEvent, Pressable } from "react-native";

import { PressableRef, SlottablePressableProps } from "../types";
import { ToggleRootProps } from "./types";
import * as Slot from "../slot";

const Root = React.forwardRef<
  PressableRef,
  SlottablePressableProps & ToggleRootProps
>(
  (
    {
      asChild,
      pressed,
      onPressedChange,
      disabled,
      onPress: onPressProp,
      ...props
    },
    ref
  ) => {
    function onPress(ev: GestureResponderEvent) {
      if (disabled) return;
      const newValue = !pressed;
      onPressedChange(newValue);
      onPressProp?.(ev);
    }

    const Component = asChild ? Slot.Pressable : Pressable;
    return (
      <Component
        ref={ref}
        aria-disabled={disabled}
        role="switch"
        aria-selected={pressed}
        onPress={onPress}
        accessibilityState={{
          selected: pressed,
          disabled,
        }}
        disabled={disabled}
        {...props}
      />
    );
  }
);

Root.displayName = "RootNativeToggle";

export { Root };
