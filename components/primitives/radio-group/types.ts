interface RadioGroupRootProps {
  value: string | undefined;
  onValueChange: (val: string) => void;
  disabled?: boolean;
}

interface RadioGroupItemProps {
  value: string;
  "aria-labelledby": string;
}

export type { RadioGroupRootProps, RadioGroupItemProps };
