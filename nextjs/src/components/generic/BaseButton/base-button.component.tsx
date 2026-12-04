import type { ComponentPropsWithRef } from "react";

import { ButtonVariant } from "./button-config";
import styles from "./BaseButton.module.scss";

const variantClasses: Record<ButtonVariant, string> = {
  [ButtonVariant.Primary]: styles.base_button__primary,
  [ButtonVariant.Secondary]: styles.base_button__secondary,
  [ButtonVariant.Danger]: styles.base_button__danger,
  [ButtonVariant.Icon]: styles.base_button__icon,
};

type BaseButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: ButtonVariant;
};

export default function BaseButton({
  variant,
  type = "button",
  className,
  ...buttonProps
}: BaseButtonProps) {
  let buttonClassName = className;

  if (variant) {
    buttonClassName = [styles.base_button, variantClasses[variant], className]
      .filter(Boolean)
      .join(" ");
  }

  return <button {...buttonProps} type={type} className={buttonClassName} />;
}
