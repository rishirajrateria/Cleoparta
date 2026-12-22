import Link from "next/link";
import { Cat } from "@/components/cats";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return <main className="lost"><Cat pose="back" coat="black" /><h1>This page knocked itself off the table</h1><p className="lead">The cat saw everything and won’t say a word.</p><div className="row"><Link className="btn" href="/">Go home</Link><Link className="btn ghost" href="/book">Book a visit</Link></div></main>;
}
