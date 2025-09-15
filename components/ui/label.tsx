import * as React from "react";

import * as LabelPrimitive from "../primitives/label";
import { cn } from "~/lib/utils";

const Label = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Text>,
  Omit<React.ComponentPropsWithoutRef<typeof LabelPrimitive.Text>, "nativeID">
>(
  (
    { className, onPress, onLongPress, onPressIn, onPressOut, ...props },
    ref
  ) => (
    <LabelPrimitive.Root
      className="web:cursor-default"
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
    >
      {/* @ts-ignore */}
      <LabelPrimitive.Text
        ref={ref}
        className={cn(
          "text-sm text-foreground native:text-base font-medium leading-none web:peer-disabled:cursor-not-allowed web:peer-disabled:opacity-70",
          className
        )}
        {...props}
      />
    </LabelPrimitive.Root>
  )
);
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
