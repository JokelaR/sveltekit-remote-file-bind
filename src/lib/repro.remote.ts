import { form } from "$app/server";
import * as v from "valibot";

export const fileForm = form(
	v.object({
		file: v.file(),
	}),
	(file) => {
		//
	},
);
