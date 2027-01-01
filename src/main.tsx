import React from "react";
import ReactDOM from "react-dom/client";
import { missingFirebaseEnv } from "./utils/firebaseEnvironment";

const root = ReactDOM.createRoot(document.getElementById("root")!);
const missing = missingFirebaseEnv(import.meta.env);

if (missing.length) {
  root.render(
    <main className="mx-auto mt-12 max-w-xl rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="mb-4 text-2xl font-bold">Настройка SkyFitness</h1>
      <p>Firebase не настроен. Скопируйте .env.example в .env.local, заполните параметры своего Firebase-проекта и перезапустите приложение.</p>
      <ul className="mt-4 list-disc pl-5 text-sm">
        {missing.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </main>
  );
} else {
  import("./App").then(({ default: App }) => {
    root.render(<React.StrictMode><App /></React.StrictMode>);
  }).catch((error: unknown) => {
    console.error("SkyFitness initialization failed", error);
    root.render(<main role="alert" className="mx-auto mt-12 max-w-xl rounded-3xl bg-white p-8">Не удалось запустить SkyFitness. Проверьте конфигурацию Firebase и консоль браузера.</main>);
  });
}
