import { AssessmentMultiForm } from "./AssessmentMultiForm";

const AssessmentStep = ({ selectedPeople, getValues, onBack, onSubmit, control, setValue }) => {
  return (
    <AssessmentMultiForm
      control={control}
      selectedPeople={selectedPeople}
      onBack={onBack}
      getValues={getValues}
      onSubmit={onSubmit}
      setValue={setValue}
    />
  );
};

export default AssessmentStep;