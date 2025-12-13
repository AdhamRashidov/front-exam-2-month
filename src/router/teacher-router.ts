import { Home } from "@/pages/teacher/home/home";
import { Group } from "@/pages/teacher/groups/group"
import { Students } from "@/pages/teacher/students/students";


export default [
	{
		path: "teacher",
		page: "",
	},
	{
		path: "home",
		page: Home,
	},
	{
		path: "group",
		page: Group,
	},
	{
		path: "students",
		page: Students,
	}
];
