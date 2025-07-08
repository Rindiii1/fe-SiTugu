import { Controller } from "react-hook-form";
import { Button } from "../../buttons/Button";
import { MainSelect } from "../../input/Input";


const SelectSurvey = ({ control, errors, onNext, surveys = [] }) => {
  const surveyOptions = surveys.map((survey) => ({
    value: String(survey.id),
    label: survey.nama_program,
  }));

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold">Pilih Survei</h2>
      {surveys.length === 0 ? (
        <Controller
          name="survey"
          control={control}
          rules={{ required: "Survei harus dipilih" }}
          render={({ field }) => (
            <MainSelect
              {...field}
              disabled
              placeholder="Tidak ada survei yang tersedia untuk Anda."
              text="Pilih survei untuk dievaluasi"
              options={surveyOptions}
              errorMsg={errors.survey?.message}
            />
          )}
        />
      ) : (
        <Controller
          name="survey"
          control={control}
          rules={{ required: "Survei harus dipilih" }}
          render={({ field }) => (
            <MainSelect
              {...field}
              text="Pilih survei untuk dievaluasi"
              options={surveyOptions}
              errorMsg={errors.survey?.message}
            />
          )}
        />
      )}
      <div className="flex w-full justify-end">
        <Button text="Lanjut" onClick={onNext} typeVariant="primary" />
      </div>
    </div>
  );
};

export default SelectSurvey;
