import { type Control, Controller, type FieldValues, type Path } from "react-hook-form";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import { useEffect, useRef } from "react";
import type { MaskitoOptions } from "@maskito/core";
import { Maskito } from "@maskito/core";

interface FormInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  valueAsNumber?: boolean;
  maskOptions?: MaskitoOptions;
}

// Объединяем свои пропсы со стандартными пропсами MUI TextField
type Props<T extends FieldValues> = FormInputProps<T> &
  Omit<TextFieldProps, "name" | "label">;

export const CustomInput = <T extends FieldValues>({
  name,
  control,
  label,
  valueAsNumber = false,
  maskOptions,
  ...rest
}: Props<T>) => {
  const innerRef = useRef<HTMLInputElement | null>(null);
  const maskitoInstance = useRef<Maskito | null>(null);

  // Destroy maskito instance on unmount
  useEffect(() => {
    return () => {
      maskitoInstance.current?.destroy();
      maskitoInstance.current = null;
    };
  }, []);

  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { onChange, onBlur, value, ref },
        fieldState: { error },
      }) => {
        const handleInputRef = (el: HTMLInputElement | null) => {
          innerRef.current = el;
          // forward ref to RHF
          if (typeof ref === "function") {
            ref(el);
          } else if (ref && typeof ref === "object") {
            (ref as { current: HTMLInputElement | null }).current = el;
          }

          // initialize Maskito when element appears
          if (maskOptions && el) {
            // destroy previous instance if any
            if (maskitoInstance.current) {
              maskitoInstance.current.destroy();
              maskitoInstance.current = null;
            }
            maskitoInstance.current = new Maskito(el, maskOptions);
          }
        };

        return (
          <TextField
            {...rest}
            sx={{
              "& input:-webkit-autofill": {
                WebkitBoxShadow: "0 0 0 100px #ffffff inset !important",
                WebkitTextFillColor: "#000000 !important",
              },
            }}
            helperText={error ? error.message : rest.helperText}
            error={!!error}
            onChange={(e) => {
              const v = (e.target as HTMLInputElement).value;
              if (valueAsNumber) {
                if (v === "") {
                  onChange(undefined);
                } else {
                  const normalized = v.replace(/\s+/g, "").replace(",", ".");
                  const num = Number(normalized);
                  onChange(Number.isNaN(num) ? undefined : num);
                }
              } else {
                onChange(v);
              }
            }}
            onBlur={(e) => {
              if (valueAsNumber) {
                const current =
                  innerRef.current?.value ??
                  (e.target as HTMLInputElement).value;
                if (current !== undefined) {
                  const normalized = current
                    .replace(/\s+/g, "")
                    .replace(",", ".");
                  const num = Number(normalized);
                  onChange(Number.isNaN(num) ? undefined : num);
                }
              }
              if (onBlur) onBlur();
            }}
            value={
              valueAsNumber && typeof value === "number"
                ? value.toLocaleString("ru-RU", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })
                : (value ?? "")
            }
            inputRef={handleInputRef}
            label={label}
            fullWidth
          />
        );
      }}
    />
  );
};
