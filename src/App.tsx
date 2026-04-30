
import RegisterForm from "./page/RegisterForm";


function App() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center justify-center">
        <RegisterForm />
      </div>
    </div>
  );
}

export default App;