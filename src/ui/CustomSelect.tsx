import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";
import {
  TextField,
  MenuItem,
  type SxProps,
  type Theme,
  InputAdornment,
  IconButton,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";

interface Option {
  value: string | number;
  label: string;
  multiplier?: number;
}

interface CustomSelectProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  options: Option[];
  label: string;
  required?: boolean;
  fullWidth?: boolean;
  size?: "small" | "medium";
  sx?: SxProps<Theme>;
  disabled?: boolean;
  placeholder?: string;
  handleChange?: () => void;
  disableClear?: boolean;
}

export const CustomSelect = <T extends FieldValues>({
  name,
  control,
  options,
  label,
  required = false,
  fullWidth = true,
  size = "medium",
  sx,
  disabled = false,
  placeholder = "Выберите...",
  handleChange,
  disableClear = false,
}: CustomSelectProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={required ? { required: `Поле "${label}" обязательно` } : undefined}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          value={field.value ?? ""}
          select
          required={required}
          label={label}
          fullWidth={fullWidth}
          size={size}
          disabled={disabled}
          error={!!error}
          helperText={error?.message}
          onChange={(e) => {
            field.onChange(e);
            if (handleChange) {
              handleChange();
            }
          }}
          sx={sx}
          slotProps={{
            select: {
              MenuProps: {
                slotProps: {
                  paper: {
                    sx: {
                      width: "244px",
                      minWidth: "100%",
                      borderRadius: 1,
                    },
                  },
                  list: {
                    sx: {
                      maxHeight: 244,
                      overflowY: "auto",
                    },
                  },
                },
              },
            },
            input: {
              endAdornment:
                field.value && !disabled && !disableClear ? (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => {
                        field.onChange("");
                        if (handleChange) {
                          handleChange();
                        }
                      }}
                      edge="end"
                      size="small"
                      tabIndex={-1}
                      sx={{ mr: 2 }}
                    >
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : null,
            },
          }}
        >
          <MenuItem
            value=""
            disabled
            sx={{ whiteSpace: "normal", wordBreak: "break-word" }}
          >
            {placeholder}
          </MenuItem>
          {options &&
            options.map(({ label, value }) => (
              <MenuItem
                value={value}
                key={value}
                sx={{ whiteSpace: "normal", wordBreak: "break-word" }}
              >
                {label}
              </MenuItem>
            ))}
        </TextField>
      )}
    />
  );
};
