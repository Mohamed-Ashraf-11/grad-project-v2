"use client";
import * as z from "zod";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { cn } from "@/lib/utils"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage
} from "@/components/ui/form"
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Textarea } from "@/components/ui/textarea";
import { Editor } from "@/components/editor";
import { Preview } from "@/components/preview";
import { Chapter } from "@prisma/client";
import { Course } from "@prisma/client";
import {}

interface ChapterDescriptionFormProps {
    initalData: Chapter  
    courseId: string;
    chapterId: string;

    };
    
const formSchema = z.object({
    description: z.string().min(1),
    });

export const ChapterDescriptionForm = (
    { initalData,
        courseId,
        chapterId
    }:
        ChapterDescriptionFormProps
) => {
    const [isEditing, setEditing] = useState(false);

    const toggleEdit = () => setEditing((current) => !current)
    const router = useRouter();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            description: initalData.description ?? "",
        },

    });
    const { isSubmitting, isValid } = form.formState;
    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}`, values)
            toast.success("Chapter updated")
            toggleEdit();
            router.refresh();
        } catch {
            toast.error("something went wrong")
        }
    }


    return (
        <div className="mt-6 border bg-slate-100 rounded-md p-4">
            <div className="font-medium flex items-center justify-between">
                Chapter description
                <Button onClick={toggleEdit} variant={"ghost"}>
                    {isEditing ? (
                        <>cancel</>
                    ) : (
                        <>
                            <Pencil className="h-4 w-4 mr-2" />
                            edit description
                        </>
                    )}

                </Button>
            </div>
            {!isEditing && (
                <div className={cn(
                    "text-sm mt-2",
                    !initalData.description && "text-slate-500 italic",

                )}>
                    {!initalData.description && "no description "}
                    {initalData.description && (
                        <Preview 
                        value={initalData.description} />
                    )}
                </div>
            )}
            {isEditing && (
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-4 mt-4"
                    >
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Editor
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex items-center gap-x-2">
                            <Button
                                disabled={!isValid || isSubmitting}
                                type="submit"

                            >
                                save
                            </Button>
                        </div>
                    </form>
                </Form>
            )}
        </div>
    );
}

