import { EmptyState } from "@/components/ui/empty-state";
import Link from "next/link";

export default function StaffNotFound() {
  return (
    <EmptyState title="That reference is not in the register.">
      <p>
        <Link href="/staff/requests">Back to the register</Link>
      </p>
    </EmptyState>
  );
}
