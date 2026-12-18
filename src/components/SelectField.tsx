"use client";

import {
  Field,
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { Check, ChevronDown } from "lucide-react";

type Option = { value: string; label: string };

export function SelectField({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: Option[];
}) {
  return (
    <Field className="select-field">
      <Label>{label}</Label>
      <Listbox name={name} defaultValue={options[0].value}>
        {({ value }) => (
          <>
            <ListboxButton className="select-trigger">
              {options.find((option) => option.value === value)?.label}
              <ChevronDown size={18} />
            </ListboxButton>
            <ListboxOptions
              className="dropdown select-options"
              anchor="bottom start"
              modal={false}
              transition
            >
              {options.map((option) => (
                <ListboxOption key={option.value} value={option.value}>
                  {option.label}
                  <Check size={17} />
                </ListboxOption>
              ))}
            </ListboxOptions>
          </>
        )}
      </Listbox>
    </Field>
  );
}
