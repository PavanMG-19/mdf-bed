import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Page Header */}
      <section className="relative bg-primary text-white py-16 lg:py-24 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://res.cloudinary.com/djmhlbhee/image/upload/v1780764606/Pragathi_school_photo_dfrs8j.jpg"
            alt="MDF College Campus"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 flex flex-col gap-3 text-center sm:text-left">
          <span className="text-secondary font-bold text-xs uppercase tracking-widest font-sans">Connect with Us</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-sans">Contact Us</h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl">
            Have questions about B.Ed eligibility, admissions, or fees? Reach out to us or visit our office.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20 flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold text-primary dark:text-white">College Contact Information</h2>
          <p className="text-sm text-neutral-dark/60 dark:text-neutral-light/60">
            For official transcripts, admissions counselling, and general administration inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-primary-light border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex gap-4">
            <div className="bg-secondary/10 text-secondary p-3 rounded-xl h-fit">
              <MapPin size={22} />
            </div>
            <div className="flex flex-col gap-1 text-xs sm:text-sm text-neutral-dark/80 dark:text-neutral-light/80">
              <h4 className="font-bold text-primary dark:text-white">Campus Address</h4>
              <p className="leading-relaxed">
                Tarapura Campus, BH Road, Sagar, Shivamogga Dist, Karnataka - 577401
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-primary-light border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex gap-4">
            <div className="bg-secondary/10 text-secondary p-3 rounded-xl h-fit">
              <Phone size={22} />
            </div>
            <div className="flex flex-col gap-1 text-xs sm:text-sm text-neutral-dark/80 dark:text-neutral-light/80">
              <h4 className="font-bold text-primary dark:text-white">Call Office</h4>
              <p>Admission Helpline: +91 7338464183</p>
              <p>Administrative Desk: +91 7338464183</p>
            </div>
          </div>

          <div className="bg-white dark:bg-primary-light border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex gap-4">
            <div className="bg-secondary/10 text-secondary p-3 rounded-xl h-fit">
              <Mail size={22} />
            </div>
            <div className="flex flex-col gap-1 text-xs sm:text-sm text-neutral-dark/80 dark:text-neutral-light/80">
              <h4 className="font-bold text-primary dark:text-white">Email Communications</h4>
              <a href="mailto:mdf.bedcollege@gmail.com" className="hover:text-secondary">mdf.bedcollege@gmail.com</a>
            </div>
          </div>

          <div className="bg-white dark:bg-primary-light border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex gap-4">
            <div className="bg-secondary/10 text-secondary p-3 rounded-xl h-fit">
              <Clock size={22} />
            </div>
            <div className="flex flex-col gap-1 text-xs sm:text-sm text-neutral-dark/80 dark:text-neutral-light/80">
              <h4 className="font-bold text-primary dark:text-white">Office Hours</h4>
              <p>Monday - Friday: 9:00 AM to 5:00 PM</p>
              <p>Saturday: 9:00 AM to 1:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
