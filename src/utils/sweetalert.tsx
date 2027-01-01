import Swal from "sweetalert2";

type AlertType = "success" | "error" | "warning" | "info";

interface AlertOptions {
  title?: string;
  text: string;
  icon: AlertType;
  confirmButtonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
  customClass?: {
    confirmButton?: string;
    cancelButton?: string;
  };
}

export const showAlert = ({
  title = "Внимание!",
  text,
  icon,
  confirmButtonText = "OK",
  cancelButtonText,
  showCancelButton = false,
  customClass = {
    confirmButton: "py-2 px-4 rounded-full bg-customGreen text-black", // Классы из вашего Button компонента
    cancelButton:
      "py-2 px-4 rounded-full bg-white text-black border border-black", // Добавлен класс для рамки
  },
}: AlertOptions) => {
  return Swal.fire({
    title,
    text,
    icon,
    confirmButtonText,
    cancelButtonText,
    showCancelButton,
    customClass, // Добавляем customClass для кнопок
  });
};
