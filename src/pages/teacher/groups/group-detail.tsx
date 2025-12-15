import React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { TeacherTable } from "@/pages/admin/components/table";
import { Button } from "@/components/ui/button";
import { useGroupDetail } from "../service/query/useGroupDetail";
import { Spinner } from "@/components/ui/spinner";
import { useParams, useNavigate } from "react-router-dom";

type Students = {
  id?: string;
  count: number;
  name: string;
  email: string;
};

export const GroupDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useGroupDetail(id as string);
  console.log(data);

  const columns: ColumnDef<Students>[] = [
    {
      accessorKey: "count",
      header: "Count",
    },
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "id",
      header: "StudentId",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        // console.log(row.original);
        return (
          <Button
            variant={"secondary"}
            onClick={() => navigate(`/app/teacher/students/${row.original.id}`)}
          >
            Ko'rish
          </Button>
        );
      },
    },
  ];

  const students: Students[] = React.useMemo(() => {
    return (
      data?.data.students.map(
        (item: { id: any; name: any; email: any }, index: number) => ({
          id: item.id,
          count: index + 1,
          name: item.name,
          email: item.email || "email yo'q",
        })
      ) ?? []
    );
  }, [data]);

  return (
    <div>
      {isLoading ? (
        <>
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <Spinner className="w-16 h-16" />
              <p className="text-lg font-medium text-muted-foreground">
                Yuklanmoqda...
              </p>
            </div>
          </div>

          <div className="animate-pulse">
            <div className="flex justify-between items-center pb-7">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 bg-muted rounded w-24"></div>
                  <div className="h-6 bg-muted rounded w-32"></div>
                </div>
              ))}
            </div>

            <div className="border rounded-lg overflow-hidden mt-4">
              <div className="bg-muted/50 p-4 flex gap-4">
                <div className="h-4 bg-muted rounded w-16"></div>
                <div className="h-4 bg-muted rounded w-32"></div>
                <div className="h-4 bg-muted rounded w-48"></div>
                <div className="h-4 bg-muted rounded w-24"></div>
              </div>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="p-4 flex gap-4 border-t">
                  <div className="h-4 bg-muted rounded w-16"></div>
                  <div className="h-4 bg-muted rounded w-32"></div>
                  <div className="h-4 bg-muted rounded w-48"></div>
                  <div className="h-6 bg-muted rounded w-24"></div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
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
          <div className="flex justify-between items-center pb-7 text-[18px] text-chart-2">
            <h1
              className="[box-shadow:-8px_-8px_15px_rgba(255,255,255,0.1),5px_5px_15px_rgba(0,0,0,0.2)] transition-all duration-300
			 border border-accent-foreground p-5 rounded-[14px] hover:cursor-pointer hover:bg-accent/30 hover:text-ring"
            >
              Guruh nomi:
              <br />
              <div className="text-chart-5">{data?.data.name}</div>
            </h1>
            <h1
              className="[box-shadow:-8px_-8px_15px_rgba(255,255,255,0.1),5px_5px_15px_rgba(0,0,0,0.2)] transition-all duration-300
			border border-accent-foreground p-5 rounded-[14px] hover:cursor-pointer hover:bg-accent/30 hover:text-ring"
            >
              Boshlanish vaqti:
              <br />
              <div className="text-chart-5">{data?.data.startTime}</div>
            </h1>
            <h1
              className="[box-shadow:-8px_-8px_15px_rgba(255,255,255,0.1),5px_5px_15px_rgba(0,0,0,0.2)] transition-all duration-300
			border border-accent-foreground p-5 rounded-[14px] hover:cursor-pointer hover:bg-accent/30 hover:text-ring"
            >
              Tugash vaqti:
              <br />
              <div className="text-chart-5">{data?.data.endTime}</div>
            </h1>
            <h1
              className="[box-shadow:-8px_-8px_15px_rgba(255,255,255,0.1),5px_5px_15px_rgba(0,0,0,0.2)] transition-all duration-300
			border border-accent-foreground p-5 rounded-[14px] hover:cursor-pointer hover:bg-accent/30 hover:text-ring"
            >
              Teacher nomi:
              <br />
              <div className="text-chart-5">{data?.data.teacher.name}</div>
            </h1>
            <h1
              className="[box-shadow:-8px_-8px_15px_rgba(255,255,255,0.1),5px_5px_15px_rgba(0,0,0,0.2)] transition-all duration-300
			border border-accent-foreground p-5 rounded-[14px] hover:cursor-pointer hover:bg-accent/30 hover:text-ring"
            >
              Student soni:
              <br />
              <div className="text-chart-5">{data?.data.students.length}</div>
            </h1>
          </div>
          <div>
            <h1 className="text-[24px] mb-5">Students</h1>
            <TeacherTable columns={columns} data={students} />
          </div>
        </>
      )}
    </div>
  );
};
