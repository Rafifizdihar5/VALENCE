import type { Metadata } from "next";
import { site } from "@/config/site";
import { getSiteData, getFormConfig } from "@/lib/data";
import { BookingWizard } from "@/components/BookingWizard";

export const revalidate = 60;
export const metadata: Metadata = { title: "Booking Sesi", description: "Ajukan booking sesi belajar VALENCE. Admin akan mengusulkan tutor dan jadwal." };

export default async function BookingPage() {
  const [data, form] = await Promise.all([getSiteData(), getFormConfig()]);
  return <BookingWizard programs={data.programs} form={form} adminWa={site.admins[0].wa} preview={!data.live} />;
}
