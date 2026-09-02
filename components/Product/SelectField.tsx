"use client";

import Select from "react-select";

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  className?: string;
}

export default function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
  className = "",
}: SelectFieldProps) {
  const formattedOptions = options.map((opt) => ({
    value: opt.value,
    label: opt.label,
  }));

  const selectedOption = formattedOptions.find((opt) => opt.value === value);

  return (
    <div className={`space-y-1.5 ${className}`}>
      <label className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <Select
        value={selectedOption}
        onChange={(opt) => onChange(opt?.value ?? "")}
        options={formattedOptions}
        placeholder={placeholder}
        isSearchable
        styles={{
          control: (base) => ({
            ...base,
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
            borderRadius: "0.5rem",
            fontSize: "0.875rem",
            boxShadow: "none",
            width: "100%",
            cursor: "pointer",
            minHeight: "2.5rem",
            "&:hover": { borderColor: "hsl(var(--primary) / 0.5)" },
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "var(--card)",
            borderColor: "var(--border)",
            borderRadius: "0.5rem",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            overflow: "visible",
          }),
          menuList: (base) => ({
            ...base,
            padding: "0.25rem",
            maxHeight: "100%",
            minHeight: "100%",
            height: "100%",
          }),
          option: (base, state) => ({
            ...base,
            cursor: "pointer",
            borderRadius: "0.375rem",
            padding: "0.5rem 0.75rem",
            backgroundColor: state.isSelected
              ? "var(--primary)"
              : state.isFocused
                ? "var(--accent)"
                : "transparent",
            color: state.isSelected
              ? "var(--primary-foreground)"
              : "var(--foreground)",
          }),
          singleValue: (base) => ({
            ...base,
            color: "var(--foreground)",
          }),
          placeholder: (base) => ({
            ...base,
            color: "var(--muted-foreground)",
          }),
          input: (base) => ({
            ...base,
            color: "var(--foreground)",
          }),
        }}
        classNamePrefix="react-select"
      />
    </div>
  );
}
