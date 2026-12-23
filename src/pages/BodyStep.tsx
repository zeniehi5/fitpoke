import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { Navigate, useNavigate } from "react-router-dom";
import { z } from "zod";
import { BottomBar } from "@/components/app/Screen";
import { StepLayout } from "@/components/app/StepLayout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePlan } from "@/state/plan-context";

const numberInRange = (
  label: string,
  unit: string,
  min: number,
  max: number
) =>
  z
    .string()
    .trim()
    .min(1, `${label}를 입력해주세요`)
    .refine((value) => !Number.isNaN(Number(value)), "숫자로 입력해주세요")
    .transform(Number)
    .pipe(
      z
        .number()
        .min(min, `${label}는 ${min}${unit} 이상이어야 해요`)
        .max(max, `${label}는 ${max}${unit} 이하여야 해요`)
    );

const BodySchema = z.object({
  gender: z.enum(["male", "female"], { message: "성별을 선택해주세요" }),
  age: numberInRange("나이", "세", 10, 100).pipe(
    z.number().int("나이는 정수로 입력해주세요")
  ),
  height: numberInRange("키", "cm", 100, 250),
  weight: numberInRange("몸무게", "kg", 20, 300),
});

const GENDERS = [
  { value: "male", label: "남성" },
  { value: "female", label: "여성" },
] as const;

interface NumberFieldProps {
  readonly id: string;
  readonly label: string;
  readonly unit: string;
  readonly inputMode: "numeric" | "decimal";
  readonly error: string | undefined;
  readonly registration: UseFormRegisterReturn;
}

function NumberField({
  id,
  label,
  unit,
  inputMode,
  error,
  registration,
}: NumberFieldProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-medium text-muted-foreground">
        {label}
      </label>
      <div
        className={cn(
          "flex items-center rounded-xl border bg-card px-4 focus-within:border-ink",
          error && "border-destructive"
        )}
      >
        <input
          id={id}
          inputMode={inputMode}
          autoComplete="off"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-[54px] w-full min-w-0 bg-transparent text-[17px] font-medium outline-none"
          {...registration}
        />
        <span className="text-[15px] text-muted-foreground">{unit}</span>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export default function BodyStep() {
  const navigate = useNavigate();
  const { draft, updateDraft } = usePlan();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof BodySchema>, undefined, z.output<typeof BodySchema>>({
    resolver: zodResolver(BodySchema),
    defaultValues: {
      gender: draft.gender,
      age: draft.age?.toString() ?? "",
      height: draft.height?.toString() ?? "",
      weight: draft.weight?.toString() ?? "",
    },
  });

  if (!draft.goal) return <Navigate to="/start/goal" replace />;

  const onSubmit = handleSubmit((values) => {
    updateDraft(values);
    navigate("/start/activity");
  });

  return (
    <StepLayout
      step={2}
      title="기본 정보를 알려주세요"
      description="칼로리 계산에만 쓰이고 따로 저장되지 않아요"
      onBack={() => navigate("/start/goal")}
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-1 flex-col">
        <div className="flex flex-col gap-[22px] px-5 pb-6">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-[13px] font-medium text-muted-foreground">
              성별
            </legend>
            <div className="flex gap-1 rounded-xl bg-track p-1">
              {GENDERS.map(({ value, label }) => (
                <label
                  key={value}
                  className="flex h-[43px] flex-1 cursor-pointer items-center justify-center rounded-[9px] text-[15px] font-medium text-muted-foreground ring-ink has-checked:bg-card has-checked:font-bold has-checked:text-ink has-focus-visible:ring-2"
                >
                  <input
                    type="radio"
                    value={value}
                    className="sr-only"
                    {...register("gender")}
                  />
                  {label}
                </label>
              ))}
            </div>
            {errors.gender && (
              <p role="alert" className="text-xs text-destructive">
                {errors.gender.message}
              </p>
            )}
          </fieldset>
          <NumberField
            id="age"
            label="나이"
            unit="세"
            inputMode="numeric"
            error={errors.age?.message}
            registration={register("age")}
          />
          <div className="flex items-start gap-3">
            <NumberField
              id="height"
              label="키"
              unit="cm"
              inputMode="decimal"
              error={errors.height?.message}
              registration={register("height")}
            />
            <NumberField
              id="weight"
              label="몸무게"
              unit="kg"
              inputMode="decimal"
              error={errors.weight?.message}
              registration={register("weight")}
            />
          </div>
        </div>
        <BottomBar>
          <Button type="submit" size="cta">
            다음
          </Button>
        </BottomBar>
      </form>
    </StepLayout>
  );
}
