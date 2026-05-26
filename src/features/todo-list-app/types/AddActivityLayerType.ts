export type AddActivityType = {
  isAdd: boolean;
  value: string;
  onClick: () => void;
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
