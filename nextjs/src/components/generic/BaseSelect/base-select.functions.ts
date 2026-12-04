import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
} from "react";

type SelectValueProps<Value extends string> = {
  options: readonly { value: Value; label: string; lang?: string }[];
  value: Value;
  onValueChange: (value: Value) => void;
  disabled?: boolean;
};

export type BaseSelectProps<Value extends string> = SelectValueProps<Value> & {
  label: string;
  className?: string;
  icon?: ReactNode;
};

export function useBaseSelect<Value extends string>({
  options,
  value,
  onValueChange,
  disabled,
}: SelectValueProps<Value>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const listboxId = `base-select-${useId()}`;
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const committed = useRef(false);
  const typeahead = useRef({ text: "", typedAt: 0 });

  const lastIndex = options.length - 1;
  const isDisabled = Boolean(disabled) || lastIndex < 0;
  const selectedIndex = options.findIndex((option) => option.value === value);
  const activeIndex =
    isDisabled || highlightedIndex === null
      ? null
      : Math.min(highlightedIndex, lastIndex);
  const isOpen = activeIndex !== null;

  if (isDisabled && highlightedIndex !== null) setHighlightedIndex(null);

  function highlight(index: number) {
    setHighlightedIndex(Math.max(0, Math.min(index, lastIndex)));
  }

  function open(index = selectedIndex) {
    committed.current = false;
    typeahead.current.text = "";
    highlight(index);
  }

  function close() {
    committed.current = true;
    typeahead.current.text = "";
    setHighlightedIndex(null);
  }

  function commit(index = activeIndex) {
    // Outside pointer presses can also blur the trigger before React rerenders.
    if (index === null || committed.current) return;
    const option = options[index];
    close();
    if (option && option.value !== value) onValueChange(option.value);
  }

  function select(index: number) {
    commit(index);
    triggerRef.current?.focus();
  }

  function toggle() {
    if (isOpen) close();
    else {
      triggerRef.current?.focus();
      open();
    }
  }

  function handleBlur() {
    if (isOpen) commit();
  }

  const handleOutsidePointerDown = useEffectEvent((event: PointerEvent) => {
    if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
      commit();
    }
  });

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () => document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex !== null) {
      listboxRef.current?.children.item(activeIndex)?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (isDisabled) return;

    switch (event.key) {
      case "Tab":
        if (isOpen) commit();
        return;
      case "Escape":
        if (!isOpen) return;
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      case "Enter":
      case " ":
        event.preventDefault();
        if (isOpen) commit();
        else open();
        return;
      case "ArrowDown":
        event.preventDefault();
        if (activeIndex === null) open();
        else if (!event.altKey) highlight(activeIndex + 1);
        return;
      case "ArrowUp":
        event.preventDefault();
        if (activeIndex === null) open(0);
        else if (event.altKey) commit();
        else highlight(activeIndex - 1);
        return;
      case "Home":
      case "End": {
        event.preventDefault();
        const index = event.key === "Home" ? 0 : lastIndex;
        if (isOpen) highlight(index);
        else open(index);
        return;
      }
      case "PageDown":
      case "PageUp":
        if (activeIndex === null) return;
        event.preventDefault();
        highlight(activeIndex + (event.key === "PageDown" ? 10 : -10));
        return;
    }

    if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();

    const currentIndex = activeIndex ?? Math.max(0, selectedIndex);
    if (!isOpen) open(currentIndex);
    const now = Date.now();
    const character = event.key.toLocaleLowerCase();
    const text = now - typeahead.current.typedAt < 500
      ? typeahead.current.text + character
      : character;
    typeahead.current = { text, typedAt: now };
    const query = [...text].every((letter) => letter === character) ? character : text;
    const start = currentIndex + (query.length === 1 ? 1 : 0);

    for (let offset = 0; offset < options.length; offset++) {
      const index = (start + offset) % options.length;
      if (options[index].label.toLocaleLowerCase().startsWith(query)) {
        highlight(index);
        break;
      }
    }
  }

  return {
    elements: {
      root: { ref: rootRef },
      trigger: { ref: triggerRef },
      listbox: { ref: listboxRef },
    },
    dropdown: {
      listboxId,
      activeIndex,
      selectedOption: options[selectedIndex],
      isDisabled,
      toggle,
      highlight,
      select,
      handleBlur,
      handleKeyDown,
    },
  };
}
