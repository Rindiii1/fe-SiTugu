import { Stepper, Step, StepLabel, currentStep } from '@mui/material';

const steps = ['Step 1', 'Step 2', 'Step 3'];

<Stepper activeStep={currentStep - 1}>
  {steps.map((label) => (
    <Step key={label}>
      <StepLabel>{label}</StepLabel>
    </Step>
  ))}
</Stepper>
