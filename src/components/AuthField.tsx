import { UseFormRegisterReturn } from 'react-hook-form';

interface AuthFieldProps {
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
}

export default function AuthField({ label, type, autoComplete, placeholder, registration, error }: AuthFieldProps) {
  return (
    <div className="form-group">
      <label htmlFor={registration.name} className="form-label">{label}</label>
      <input
        {...registration}
        id={registration.name}
        type={type}
        autoComplete={autoComplete}
        className="input"
        placeholder={placeholder}
      />
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
