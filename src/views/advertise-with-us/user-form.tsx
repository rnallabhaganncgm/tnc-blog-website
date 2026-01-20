"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Mail,
  Send,
  Calendar,
  Lock,
} from "lucide-react";

const formSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  email: z.string().email("Invalid email address"),
  budget: z.string().min(1, "Please select a budget"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function UserForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(data: FormData) {
    console.log(data);
  }

  return (
    <section className="w-full bg-black py-28 px-6 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-3">
          Ready to Reach Your Next Million Users?
        </h2>

        <p className="text-white/60 max-w-2xl mx-auto mb-14">
          Let’s discuss how we can amplify your brand. Get in touch with our
          partnership team today.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 text-start">
          {[
            {
              icon: <Mail className="w-5 h-5" />,
              title: "Email Us",
              desc: "advertise@cryptocoin.com",
              action: "Send Message",
            },
            {
              icon: <Send className="w-5 h-5" />,
              title: "Message on Telegram",
              desc: "@CryptoCoinPartners",
              action: "Start Chat",
            },
            {
              icon: <Calendar className="w-5 h-5" />,
              title: "Book a Call",
              desc: "15–30 min consultation",
              action: "View Calendar",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-gradient-to-b from-[#151515] to-[#0f0f0f] border border-white/5 rounded-xl p-6"
            >
              <div className="w-10 h-10 mb-4 rounded-lg bg-[#14cfc7]/20 text-[#14cfc7] flex items-center justify-center">
                {item.icon}
              </div>
              <h4 className="font-semibold mb-1">{item.title}</h4>
              <p className="text-sm text-white/60 mb-3">{item.desc}</p>
              <button className="text-sm text-[#14cfc7] hover:underline">
                {item.action} →
              </button>
            </div>
          ))}
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-gradient-to-b from-[#151515] to-[#0f0f0f] border border-white/5 rounded-2xl p-8 text-start"
        >
          <div className="space-y-6">
            <div>
              <label className="text-sm mb-1 block">
                Company Name *
              </label>
              <input
                {...register("companyName")}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm"
                placeholder="Your Company"
              />
              {errors.companyName && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.companyName.message}
                </p>
              )}
            </div>
            <div>
              <label className="text-sm mb-1 block">
                Contact Email *
              </label>
              <input
                {...register("email")}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm"
                placeholder="you@company.com"
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label className="text-sm mb-1 block">
                Campaign Budget *
              </label>
              <select
                {...register("budget")}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm"
              >
                <option value="">Select budget range</option>
                <option>$1,000 – $5,000</option>
                <option>$5,000 – $10,000</option>
                <option>$10,000+</option>
              </select>
              {errors.budget && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.budget.message}
                </p>
              )}
            </div>
            <div>
              <label className="text-sm mb-1 block">
                Interested In *
              </label>
              <select
                {...register("service")}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm"
              >
                <option value="">Select service</option>
                <option>Display Ads</option>
                <option>Editorial Services</option>
                <option>Social Media Campaign</option>
                <option>Custom Campaign</option>
              </select>
              {errors.service && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.service.message}
                </p>
              )}
            </div>
            <div>
              <label className="text-sm mb-1 block">
                Message (Optional)
              </label>
              <textarea
                {...register("message")}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm min-h-[100px]"
                placeholder="Tell us about your project..."
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#14cfc7] text-black font-semibold py-3 rounded-lg hover:opacity-90 transition disabled:opacity-50"
            >
              Get Started
            </button>
            <p className="flex items-center justify-center gap-2 text-xs text-white/50">
              <Lock className="w-3 h-3" />
              Your information is secure. We’ll respond within 24 hours.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
