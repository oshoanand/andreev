// "use client";

// import { useForm, Controller } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { useFormState, useFormStatus } from "react-dom";
// import { useEffect, ChangeEvent, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { submitContactForm } from "@/app/action";
// import { useToast } from "@/hooks/use-toast";
// import { MessageSquare, Send, User, Phone, X } from "lucide-react";
// import { Button } from "@/components/ui/button";

// const contactFormSchema = z.object({
//   name: z.string().min(6, { message: "Name must be at least 6 characters." }),
//   mobile: z
//     .union([
//       z.string().length(0),
//       z
//         .string()
//         .regex(/^\+7 \d{10}$/, "Mobile number must be 10 digits after +7"),
//     ])
//     .optional()
//     .or(z.literal("")),

//   message: z
//     .string()
//     .min(50, { message: "Message must be at least 50 characters" })
//     .max(5000),
// });

// type ContactFormValues = z.infer<typeof contactFormSchema>;

// const initialState = {
//   message: "",
//   errors: null,
//   isSuccess: false,
// };

// function SubmitButton() {
//   const { pending } = useFormStatus();
//   return (
//     <Button
//       type="submit"
//       disabled={pending}
//       className="w-full bg-blue-500 text-white py-3 rounded-xl font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
//     >
//       {pending ? "Sending..." : "Send Message"}
//       {!pending && <Send className="ml-2 h-4 w-4" />}
//     </Button>
//   );
// }

// export default function FloatingButtonForm() {
//   const [isFormOpen, setIsFormOpen] = useState(false);
//   const [state, formAction] = useFormState(submitContactForm, initialState);
//   const { toast } = useToast();

//   const form = useForm<ContactFormValues>({
//     resolver: zodResolver(contactFormSchema),
//     defaultValues: {
//       name: "",
//       mobile: "",
//       message: "",
//     },
//     mode: "onChange",
//   });

//   useEffect(() => {
//     if (state.message) {
//       toast({
//         title: state.isSuccess ? "Success!" : "Oops!",
//         description: state.message,
//         variant: state.isSuccess ? "default" : "destructive",
//       });
//       if (state.isSuccess) {
//         form.reset();
//       }
//     }
//   }, [state, toast, form]);

//   const onSubmit = (data: ContactFormValues) => {
//     const formData = new FormData();
//     Object.entries(data).forEach(([key, value]) => {
//       if (value) {
//         if (key === "mobile") {
//           formData.append(key, value.replace("+7 ", ""));
//         } else {
//           formData.append(key, value);
//         }
//       }
//     });
//     formAction(formData);
//   };

//   return (
//     <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
//       <AnimatePresence>
//         {isFormOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: 20, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 20, scale: 0.95 }}
//             className="bg-white rounded-2xl shadow-2xl p-6 w-[90vw] max-w-sm mb-4 border border-stone-100"
//           >
//             <div className="flex justify-between items-center mb-6">
//               <div>
//                 <h3 className="text-xl font-serif font-bold text-stone-900">
//                   Send us a message
//                 </h3>
//                 <p className="text-stone-500 text-sm">
//                   We typically reply within 2 hours.
//                 </p>
//               </div>
//               <button
//                 onClick={() => setIsFormOpen(false)}
//                 className="p-1 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
//               {/* Full Name */}
//               <div className="space-y-1">
//                 <div className="relative">
//                   <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
//                   <input
//                     {...form.register("name")}
//                     type="text"
//                     placeholder="Full Name"
//                     className={`w-full pl-10 pr-4 py-2.5 bg-stone-50 border rounded-xl outline-none focus:ring-2 transition-all ${
//                       form.formState.errors.name
//                         ? "border-red-300 focus:ring-red-100 focus:border-red-400"
//                         : "border-stone-200 focus:ring-stone-100 focus:border-stone-400"
//                     }`}
//                   />
//                 </div>
//                 {form.formState.errors.name && (
//                   <p className="text-xs font-medium text-red-500">
//                     {form.formState.errors.name.message}
//                   </p>
//                 )}
//               </div>
//               {/* Mobile Number */}
//               <div className="space-y-1">
//                 <div className="relative">
//                   <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
//                   <Controller
//                     name="mobile"
//                     control={form.control}
//                     render={({ field }) => (
//                       <input
//                         {...field}
//                         id="mobile"
//                         type="tel"
//                         placeholder="+7 Your Mobile Number"
//                         onChange={(e: ChangeEvent<HTMLInputElement>) => {
//                           const inputValue = e.target.value;
//                           const digitsOnly = inputValue.replace(/\D/g, "");
//                           const currentValue = field.value || "";

//                           // If user is trying to delete "+7 " prefix, allow it.
//                           if (
//                             inputValue.length < currentValue.length &&
//                             !inputValue.startsWith("+7 ")
//                           ) {
//                             field.onChange("");
//                             return;
//                           }

//                           // Remove the '7' if it's the start of the digits
//                           let number = digitsOnly;
//                           if (number.startsWith("7")) {
//                             number = number.substring(1); // Fixed logic: substring(1) removes the first char '7'
//                           }

//                           // Limit to 10 digits
//                           number = number.substring(0, 10);

//                           if (number.length > 0) {
//                             field.onChange("+7 " + number);
//                           } else {
//                             field.onChange("");
//                           }
//                         }}
//                         className={`w-full pl-10 pr-4 py-2.5 bg-stone-50 border rounded-xl outline-none focus:ring-2 transition-all ${
//                           form.formState.errors.mobile
//                             ? "border-red-300 focus:ring-red-100 focus:border-red-400"
//                             : "border-stone-200 focus:ring-stone-100 focus:border-stone-400"
//                         }`}
//                       />
//                     )}
//                   />
//                 </div>
//                 {form.formState.errors.mobile && (
//                   <p className="text-xs font-medium text-red-500">
//                     {form.formState.errors.mobile.message}
//                   </p>
//                 )}
//               </div>
//               {/* Message */}
//               <div className="space-y-1">
//                 <textarea
//                   {...form.register("message")}
//                   placeholder="How can we help you?"
//                   rows={4}
//                   className={`w-full p-4 bg-stone-50 border rounded-xl outline-none focus:ring-2 transition-all resize-none ${
//                     form.formState.errors.message
//                       ? "border-red-300 focus:ring-red-100 focus:border-red-400"
//                       : "border-stone-200 focus:ring-stone-100 focus:border-stone-400"
//                   }`}
//                 />

//                 {form.formState.errors.message && (
//                   <span className="text-xs text-red-500 ml-1">
//                     {form.formState.errors.message.message}
//                   </span>
//                 )}
//               </div>
//               <SubmitButton />
//             </form>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <motion.button
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//         onClick={() => setIsFormOpen(!isFormOpen)}
//         className={`p-4 rounded-full shadow-lg transition-colors flex items-center justify-center ${
//           isFormOpen
//             ? "bg-stone-800 text-white"
//             : "bg-red-600 text-white hover:bg-red-700"
//         }`}
//       >
//         {isFormOpen ? <X size={24} /> : <MessageSquare size={24} />}
//       </motion.button>
//     </div>
//   );
// }

"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useFormState, useFormStatus } from "react-dom";
import { useEffect, ChangeEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { submitContactForm } from "@/app/action";
import { useToast } from "@/hooks/use-toast";
import { MessageSquare, Send, User, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactFormSchema = z.object({
  name: z
    .string()
    .min(8, { message: "Имя должно содержать не менее 8 символов." }),
  mobile: z
    .union([
      z.string().length(0),
      z
        .string()
        .regex(/^\+7 \d{10}$/, "Номер должен содержать 10 цифр после +7"),
    ])
    .optional()
    .or(z.literal("")),

  message: z
    .string()
    .min(10, { message: "Сообщение должно содержать не менее 10 символов" })
    .max(5000),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const initialState = {
  message: "",
  errors: null,
  isSuccess: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-red-600 text-white py-3 rounded-xl font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {pending ? "Отправка..." : "Отправить"}
      {!pending && <Send className="ml-2 h-4 w-4" />}
    </Button>
  );
}

export default function FloatingButtonForm() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      mobile: "",
      message: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.isSuccess ? "Успешно!" : "Ошибка!",
        description: state.message,
        variant: state.isSuccess ? "success" : "destructive",
      });
      if (state.isSuccess) {
        form.reset();
        setIsFormOpen(false);
      }
    }
  }, [state, toast, form]);

  const onSubmit = (data: ContactFormValues) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value) {
        if (key === "mobile") {
          formData.append(key, value.replace("+7 ", ""));
        } else {
          formData.append(key, value);
        }
      }
    });
    formAction(formData);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-white rounded-2xl shadow-2xl p-6 w-[90vw] max-w-sm mb-4 border border-stone-100"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Напишите нам
                </h3>
                <p className="text-stone-500 text-sm">
                  Мы обычно отвечаем в течение 2 часов.
                </p>
              </div>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-1 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <input
                    {...form.register("name")}
                    type="text"
                    placeholder="ФИО"
                    className={`w-full pl-10 pr-4 py-2.5 bg-stone-50 border rounded-xl outline-none focus:ring-2 transition-all ${
                      form.formState.errors.name
                        ? "border-red-300 focus:ring-red-100 focus:border-red-400"
                        : "border-stone-200 focus:ring-stone-100 focus:border-stone-400"
                    }`}
                  />
                </div>
                {form.formState.errors.name && (
                  <p className="text-xs font-medium text-red-500">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
              {/* Mobile Number */}
              <div className="space-y-1">
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Controller
                    name="mobile"
                    control={form.control}
                    render={({ field }) => (
                      <input
                        {...field}
                        id="mobile"
                        type="tel"
                        placeholder="+7 Ваш номер телефона"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const inputValue = e.target.value;
                          const digitsOnly = inputValue.replace(/\D/g, "");
                          const currentValue = field.value || "";

                          // If user is trying to delete "+7 " prefix, allow it.
                          if (
                            inputValue.length < currentValue.length &&
                            !inputValue.startsWith("+7 ")
                          ) {
                            field.onChange("");
                            return;
                          }

                          // Remove the '7' if it's the start of the digits
                          let number = digitsOnly;
                          if (number.startsWith("7")) {
                            number = number.substring(1);
                          }

                          // Limit to 10 digits
                          number = number.substring(0, 10);

                          if (number.length > 0) {
                            field.onChange("+7 " + number);
                          } else {
                            field.onChange("");
                          }
                        }}
                        className={`w-full pl-10 pr-4 py-2.5 bg-stone-50 border rounded-xl outline-none focus:ring-2 transition-all ${
                          form.formState.errors.mobile
                            ? "border-red-300 focus:ring-red-100 focus:border-red-400"
                            : "border-stone-200 focus:ring-stone-100 focus:border-stone-400"
                        }`}
                      />
                    )}
                  />
                </div>
                {form.formState.errors.mobile && (
                  <p className="text-xs font-medium text-red-500">
                    {form.formState.errors.mobile.message}
                  </p>
                )}
              </div>
              {/* Message */}
              <div className="space-y-1">
                <textarea
                  {...form.register("message")}
                  placeholder="Чем мы можем вам помочь?"
                  rows={4}
                  className={`w-full p-4 bg-stone-50 border rounded-xl outline-none focus:ring-2 transition-all resize-none ${
                    form.formState.errors.message
                      ? "border-red-300 focus:ring-red-100 focus:border-red-400"
                      : "border-stone-200 focus:ring-stone-100 focus:border-stone-400"
                  }`}
                />

                {form.formState.errors.message && (
                  <span className="text-xs text-red-500 ml-1">
                    {form.formState.errors.message.message}
                  </span>
                )}
              </div>
              <SubmitButton />
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsFormOpen(!isFormOpen)}
        className={`p-4 rounded-full shadow-lg transition-colors flex items-center justify-center ${
          isFormOpen
            ? "bg-stone-800 text-white"
            : "bg-red-600 text-white hover:bg-red-700"
        }`}
      >
        {isFormOpen ? <X size={20} /> : <MessageSquare size={20} />}
      </motion.button>
    </div>
  );
}
