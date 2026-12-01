
"use client"

import { useForm } from "react-hook-form";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { type GenerateDynamicFormOutput } from "@/ai/flows/ultimatum-dynamic-form-generation";
import { X, Save, Workflow, Shield } from "lucide-react";

interface DynamicInterfaceProps {
  fields: GenerateDynamicFormOutput;
  intent: string;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function DynamicInterface({ fields, intent, onClose, onSubmit }: DynamicInterfaceProps) {
  const form = useForm();

  return (
    <div className="animate-morph bg-white border border-neutral-100 rounded-[2.5rem] p-8 shadow-2xl space-y-8">
      <div className="flex items-center justify-between border-b border-neutral-50 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neutral-900 rounded-2xl shadow-lg">
            <Workflow className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-headline font-bold text-neutral-900">Ultimatum Task Bridge</h2>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Dynamic Mapping Execution</span>
              <div className="px-2 py-0.5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded text-[8px] font-bold uppercase tracking-tighter">
                Risk Level 2: Draft
              </div>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-neutral-50 rounded-full h-10 w-10">
          <X className="w-5 h-5 text-neutral-400" />
        </Button>
      </div>
      
      <div className="space-y-8">
        <div className="px-4 py-3 bg-neutral-50 rounded-2xl border border-neutral-100 flex items-center gap-3">
          <Shield className="w-4 h-4 text-indigo-500 shrink-0" />
          <p className="text-xs text-neutral-500 font-medium">This operation will create a <span className="text-black font-bold">Draft Record</span> in the target system based on intent: <span className="text-black font-bold">"{intent}"</span></p>
        </div>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {fields.map((field) => (
                <FormField
                  key={field.name}
                  control={form.control}
                  name={field.name}
                  render={({ field: formField }) => (
                    <FormItem className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                      <FormLabel className="text-[11px] uppercase font-bold tracking-wider text-neutral-500">{field.label}</FormLabel>
                      <FormControl>
                        {renderInput(field, formField)}
                      </FormControl>
                      {field.description && <FormDescription className="text-[10px] text-neutral-400">{field.description}</FormDescription>}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>
            
            <div className="flex justify-end pt-4 gap-4">
              <Button type="button" variant="ghost" onClick={onClose} className="text-neutral-500 font-bold px-6">Discard Draft</Button>
              <Button type="submit" className="bg-black text-white hover:bg-neutral-800 px-10 rounded-2xl shadow-xl h-12 font-bold transition-all active:scale-95">
                <Save className="w-4 h-4 mr-2" />
                Stage Draft in Stack
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}

function renderInput(field: any, formField: any) {
  const commonClasses = "bg-neutral-50 border-neutral-100 focus:bg-white focus:border-black transition-all rounded-xl h-12 text-sm font-medium";
  
  switch (field.type) {
    case 'select':
      return (
        <Select onValueChange={formField.onChange} defaultValue={formField.value}>
          <SelectTrigger className={commonClasses}>
            <SelectValue placeholder={field.placeholder || "Select option"} />
          </SelectTrigger>
          <SelectContent>
            {field.options?.map((opt: string) => (
              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    case 'textarea':
      return <Textarea {...formField} placeholder={field.placeholder} className={`${commonClasses} resize-none min-h-[100px] py-4`} />;
    case 'checkbox':
      return <Checkbox checked={formField.value} onCheckedChange={formField.onChange} className="mt-1" />;
    case 'date':
      return <Input type="date" {...formField} className={commonClasses} />;
    default:
      return <Input type={field.type} {...formField} placeholder={field.placeholder} className={commonClasses} />;
  }
}
