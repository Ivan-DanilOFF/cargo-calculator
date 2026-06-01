import { maskitoNumberOptionsGenerator } from "@maskito/kit";
import type { MaskitoOptions } from "@maskito/core";

// Генератор маски для чисел с пробелами и копейками
export const currencyMaskOptions: MaskitoOptions =
  maskitoNumberOptionsGenerator({
    maximumFractionDigits: 2, // 2 знака после запятой (копейки)
    decimalSeparator: ",", // запятая как разделитель копеек
    thousandSeparator: " ", // пробел как разделитель тысяч
    min: 0, // минимальное значение
    max: Number.MAX_SAFE_INTEGER, // максимальное значение
    minimumFractionDigits: 2, // всегда показываем 2 знака после запятой (включая ,00)
  });
