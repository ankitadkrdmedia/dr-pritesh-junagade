import {
  Activity, ArrowRight, ArrowUpRight, Award, Baby, BadgeCheck, BedDouble, BookOpen,
  Building2, CalendarCheck, Check, CheckCircle2, ChevronDown, ChevronRight, ClipboardList,
  Clock, Compass, Dna, Droplet, FileText, FlaskConical, GraduationCap, Heart, HeartHandshake,
  HeartPulse, Hospital, Mail, MapPin, Menu, MessageCircle, Microscope,
  Phone, Pill, Plus, Quote, Search, Send, Shield, ShieldCheck, Sparkles, Star, Stethoscope,
  Target, Upload, User, Users, X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Activity, ArrowRight, ArrowUpRight, Award, Baby, BadgeCheck, BedDouble, BookOpen,
  Building2, CalendarCheck, Check, CheckCircle2, ChevronDown, ChevronRight, ClipboardList,
  Clock, Compass, Dna, Droplet, FileText, FlaskConical, GraduationCap, Heart, HeartHandshake,
  HeartPulse, Hospital, Mail, MapPin, Menu, MessageCircle, Microscope,
  Phone, Pill, Plus, Quote, Search, Send, Shield, ShieldCheck, Sparkles, Star, Stethoscope,
  Target, Upload, User, Users, X,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = icons[name] ?? Droplet;
  return <Cmp className={className} aria-hidden="true" />;
}
