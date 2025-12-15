import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UseStudentDetail } from "../service/query/useStudentDetail";
import { UseEvaluteStudent } from "../service/mutation/useEvaluteStudent";
import { toast } from "sonner";

export const StudentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, isError } = UseStudentDetail(id!);
  const evaluteMutation = UseEvaluteStudent(id!);

  const [grade, setGrade] = React.useState<string>("");
  const [behavior, setBehavior] = React.useState<string>("");

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="p-6">
        <p className="text-red-500 mb-4">Data not found...</p>
        <Button
          variant={"destructive"}
          onClick={() => navigate("/app/teacher/students")}
        >
          back
        </Button>
      </div>
    );
  }

  const student = data.data; ////////////
  console.log("data:::", data.data);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!grade || !behavior) {
      toast.error("Input maydonlar bo'sh bo'lmasligi kerak", {
        position: "top-center",
        style: {
          color: "red",
        },
      });

      return;
    }

    try {
      const result = await evaluteMutation.mutateAsync({
        grade: Number(grade),
        behavior: String(behavior),
      });
      console.log(result);

      toast.success("O'quvchi bahosi muvaffaqiyatli saqlandi.", {
        position: "top-center",
        style: {
          color: "green",
        },
      });

      setGrade("");
      setBehavior("");
    } catch (error: any) {
      console.log(error);

      if (error?.response) {
        const status = error.response.status;
        const message = error.response.data?.message || error.response.data;

        alert(`Xato (${status}): ${JSON.stringify(message)}`);
      } else if (error?.request) {
        alert("Server javob bermadi. Iltimos, qaytadan urinib ko'ring.");
      } else {
        alert(`Xato: ${error.message}`);
      }
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-end">
        <Button
          size={"lg"}
          variant={"ghost"}
          onClick={() => navigate(-1)}
          className="mb-6 text-[18px] text-primary"
        >
          ← Orqaga
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card shadow-md rounded-lg p-6">
          <h1 className="text-2xl text-primary font-bold mb-6">
            Talaba ma'lumotlari
          </h1>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-chart-1">Ism</p>
              <p className="font-medium text-chart-5 text-lg">
                {student?.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-chart-1">Email</p>
              <p className="font-medium text-chart-5 text-lg">
                {student?.email}
              </p>
            </div>
            <div>
              <p className="text-sm text-chart-1">Grade</p>
              <p className="font-medium text-sm text-chart-5">
                {student?.grade || "--"}
              </p>
            </div>
            <div>
              <p className="text-sm text-chart-1">Behavior</p>
              <p className="font-medium text-sm text-chart-5">
                {student?.behavior || "--"}
              </p>
            </div>
            <div>
              <p className="text-sm text-chart-1">Guruh</p>
              <p className="font-medium text-chart-5 text-lg">
                {student?.group?.name || "Guruhsiz vatan xoyini"}
                {console.log("group", student?.group?.name)}
              </p>
            </div>

            {student?.isActive !== undefined && (
              <div>
                <p className="text-sm text-secondary">Status</p>
                <p className="font-medium text-lg">
                  {student.isActive ? (
                    <span className="text-green-600"> Active</span>
                  ) : (
                    <span className="text-red-600"> Inactive</span>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-card shadow rounded-lg p-6">
          <h2 className="text-2xl text-primary font-bold mb-10">
            Talabani baholash
          </h2>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div>
              <Label className="text-[20px] text-chart-4 mb-2" htmlFor="grade">
                Grade (Baho)
              </Label>
              <Input
                id="grade"
                type="number"
                placeholder="1-5"
                min="1"
                max="5"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="mt-1 text-chart-3 h-[50px]"
              />
            </div>

            <div>
              <Label
                className="text-[20px] text-chart-4 mb-2"
                htmlFor="behavior"
              >
                Behavior (Xulq-atvor)
              </Label>
              <Input
                id="behavior"
                type="string"
                placeholder="yaxshi/alo"
                value={behavior}
                onChange={(e) => setBehavior(e.target.value)}
                className="mt-1 text-chart-3 h-[50px]"
              />
            </div>

            <Button
              size={"lg"}
              type="submit"
              className="w-full h-[60px] text-[20px]"
              disabled={evaluteMutation.isPending}
            >
              {evaluteMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <Spinner className="w-4 h-4" />
                  Saqlanmoqda...
                </span>
              ) : (
                "Baholashni saqlash"
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
