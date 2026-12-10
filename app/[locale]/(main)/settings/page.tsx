"use client";

import { useAuth } from "@/context/AuthContext";
import SettingsTab from "@/app/[locale]/components/Profile/SettingsTab";

export default function SettingsPage() {
    const { user } = useAuth();

    return (
        <div className="mx-auto w-full max-w-4xl px-4 py-10">
            <SettingsTab
                email={user?.email}
                phone={user?.profile?.phone ?? undefined}
            />
        </div>
    );
}
