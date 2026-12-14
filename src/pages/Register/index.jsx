import { NavLink } from 'react-router';
import { useForm } from 'react-hook-form';
import Input from '../../components/Input/Input';
import { formData } from '../../datas/datas';



const Register = () => {
  const { handleSubmit, control } = useForm();
  const onSubmit = (data) => {
    console.log("Registration submitted: ", data);
    alert("Registration Successful!");
  };

  return (
    <div className="relative flex justify-center items-center min-h-[calc(100vh-80px)] px-5 py-10 overflow-hidden">
      {/* Background decorative glows (::before & ::after replacements) */}
      <div className="pointer-events-none absolute top-[15%] left-[20%] z-0 h-[300px] w-[300px] rounded-full bg-[var(--accent)] opacity-40 blur-[80px] animate-[float1_8s_infinite_alternate_ease-in-out]" />
      <div className="pointer-events-none absolute bottom-[15%] right-[20%] z-0 h-[300px] w-[300px] rounded-full bg-[#3b82f6] opacity-40 blur-[80px] animate-[float2_8s_infinite_alternate_ease-in-out]" />

      {/* Card Container */}
      <div className="group z-10 w-full max-w-[520px] rounded-[20px] sm:rounded-[24px] border border-[var(--card-border)] bg-[var(--card-bg)] p-6 sm:p-12 backdrop-blur-[20px] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] animate-[cardEntry_0.6s_cubic-bezier(0.16,1,0.3,1)_forwards]">
        
        {/* Header */}
        <div className="text-center mb-9">
          <div className="mx-auto mb-5 flex h-[60px] w-[60px] items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[#3b82f6] text-[var(--text-primary)] shadow-[0_8px_16px_rgba(139,92,246,0.3)] -rotate-[5deg] transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3z" />
            </svg>
          </div>
          <h1 className="font-[var(--font-heading)] text-[1.8rem] sm:text-[2.2rem] font-extrabold tracking-[-0.5px] mb-2 bg-gradient-to-r from-white to-[#c7d2fe] bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="text-[0.95rem] font-light leading-relaxed text-[var(--text-secondary)]">
            Join us today! Enter your details below to get started.
          </p>
        </div>

        {/* Form */}
        <form className="flex flex-col" onSubmit={handleSubmit(onSubmit)}>
          {formData.map((item) => (
            <Input
              key={item.id}
              name={item.name}
              control={control}
              type={item.type}
              placeholder={item.placeholder}
            />
          ))}

          <button
            type="submit"
            className="group/btn mt-2.5 flex h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl border-none bg-gradient-to-br from-[var(--accent)] to-[#6366f1] text-[16px] font-semibold text-white shadow-[0_4px_12px_rgba(139,92,246,0.3)] outline-none transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-0.5 hover:from-[#9333ea] hover:to-[#4f46e5] hover:shadow-[0_8px_20px_rgba(139,92,246,0.4)] active:translate-y-0 active:shadow-[0_4px_10px_rgba(139,92,246,0.2)]"
          >
            Get Started
            <svg
              className="transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-[14px] text-[var(--text-secondary)]">
          <p>
            Already have an account?{' '}
            <NavLink
              to="/"
              className="font-medium text-[var(--accent-hover)] no-underline transition-colors duration-200 hover:text-white hover:underline"
            >
              Sign In
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;