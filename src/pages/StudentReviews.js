import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaUserCircle } from "react-icons/fa";
import Footer from "../components/Footer";
import staticRouteSeo from "../data/staticRouteSeo.json";
import usePageMeta from "../hooks/usePageMeta";

const reviews = [
  {
    name: "Kushal Reddy",
    course: "Digital Marketing Certification Training",
    text: "Digital marketing in Trivoxa Technologies is very practical. I learned SEO, Google Ads, social media marketing, analytics, email marketing, ORM and affiliate marketing through engaging assignments and practical work.",
  },
  {
    name: "Mahesh Kudugal",
    course: "Python Full Stack Training",
    text: "The Python Full Stack training was informative, with expert instructors sharing practical insights and real-world examples that strengthened my skills and understanding.",
  },
  {
    name: "Raviranjan",
    course: "Java Full Stack Training",
    text: "I joined Java Full Stack with little coding knowledge. The training helped me gain knowledge and confidence, and I am now able to work on my own projects.",
  },
];

export default function StudentReviewsPage() {
  usePageMeta(staticRouteSeo["/student-reviews"]);
  const reviewSlots = Array.from({ length: 30 }, (_, index) => index + 1);

  return (
    <main>
      <section className="bg-gradient-to-br from-indigo-50 via-white to-slate-50 py-10 sm:py-12 lg:py-14 xl:py-16">
        <div className="page-container max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Learner Feedback</p>
          <h1 className="mt-3 text-[32px] font-extrabold leading-tight text-slate-950 sm:text-5xl">Student Reviews and Feedback</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
            Hear directly from learners about their training experience, mentors, practical projects and career assistance.
          </p>
        </div>
      </section>

      <section className="bg-white pb-16 pt-10 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
        <div className="page-container">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex gap-1 text-amber-400" aria-label="Student rating">
                  {[1, 2, 3, 4, 5].map((star) => <FaStar key={star} />)}
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-600">"{review.text}"</p>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    {review.name.split(" ").map((part) => part[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{review.name}</p>
                    <p className="text-xs text-slate-500">{review.course}</p>
                  </div>
                </div>
              </article>
            ))}
            {reviewSlots.map((slot) => (
              <article key={`pending-review-${slot}`} className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
                <div className="flex gap-1 text-slate-300" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => <FaStar key={star} />)}
                </div>
                <div className="mt-5 flex min-h-28 flex-col items-center justify-center rounded-xl bg-white text-center">
                  <FaUserCircle aria-hidden="true" className="text-4xl text-slate-300" />
                  <p className="mt-2 text-sm font-bold text-slate-600">Student review pending</p>
                  <p className="mt-1 px-3 text-xs text-slate-500">Verified feedback will be added with student consent.</p>
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">Review awaiting approval</p>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/placements/assistance" className="rounded-lg bg-orange-700 px-6 py-3 text-sm font-bold text-white hover:bg-orange-800">
              Get Career Assistance
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
