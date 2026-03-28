import type { ChangeEvent, InputHTMLAttributes } from "react";

import type { OilForm } from "@/lib/types";

type Props = {
  formData: OilForm;
  disabled?: boolean;
  onChange: (field: keyof OilForm, value: string) => void;
  onSubmit: () => void;
};

const fields: Array<{
  key: keyof OilForm;
  label: string;
  placeholder: string;
  full?: boolean;
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
}> = [
  { key: "nombre", label: "Nombre", placeholder: "Nombre" },
  { key: "telefono", label: "Teléfono", placeholder: "Teléfono", inputMode: "tel" },
  { key: "patente", label: "Patente", placeholder: "Patente" },
  { key: "marca", label: "Marca", placeholder: "Marca" },
  { key: "modelo", label: "Modelo", placeholder: "Modelo" },
  { key: "anio", label: "Año", placeholder: "Año", inputMode: "numeric" },
  { key: "motor", label: "Motor", placeholder: "Motor" },
  { key: "kilometraje", label: "Kilometraje", placeholder: "Kilometraje", inputMode: "numeric" },
  { key: "combustible", label: "Combustible", placeholder: "Combustible", full: true },
];

export function OilFormCard({ formData, disabled = false, onChange, onSubmit }: Props) {
  return (
    <div className="formCard">
      <div className="small" style={{ marginBottom: 10 }}>
        Complete los datos para recomendar aceite y filtro.
      </div>

      <div className="formGrid">
        {fields.map((field) => (
          <label key={field.key} className={`fieldGroup ${field.full ? "full" : ""}`.trim()}>
            <span className="fieldLabel">{field.label}</span>
            <input
              className="textInput"
              aria-label={field.label}
              placeholder={field.placeholder}
              value={formData[field.key]}
              inputMode={field.inputMode}
              onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(field.key, event.target.value)}
              disabled={disabled}
            />
          </label>
        ))}
      </div>

      <div className="ctaRow">
        <button type="button" className="sendBtn" onClick={onSubmit} disabled={disabled}>
          {disabled ? "Enviando..." : "Enviar datos"}
        </button>
      </div>
    </div>
  );
}
