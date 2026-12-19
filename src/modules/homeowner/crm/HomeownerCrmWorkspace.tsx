"use client";

import * as React from "react";

import { Trash } from "@/icons/phosphor";
import { toast } from "sonner";

import type { HomeownerCrmQuote } from "@/mocks/homeowner-crm";
import { HomeownerCrmCommandBar } from "@/modules/homeowner/crm/components/HomeownerCrmCommandBar";
import { HomeownerCrmModal } from "@/modules/homeowner/crm/components/HomeownerCrmModal";
import { HomeownerCrmQuoteForm } from "@/modules/homeowner/crm/components/HomeownerCrmQuoteForm";
import { useHomeownerCrm } from "@/modules/homeowner/crm/HomeownerCrmProvider";
import { splitHomeownerCrmName } from "@/modules/homeowner/crm/lib/formatHomeownerCrm";

import { Icon } from "@/icons/Icon";
import { Button, Input } from "@/components/ui";

interface HomeownerCrmWorkspaceProps {
  title: string;
  children: (actions: {
    openEditQuote: (quote: HomeownerCrmQuote) => void;
    openDeleteQuote: (quote: HomeownerCrmQuote) => void;
  }) => React.ReactNode;
}

function HomeownerCrmWorkspace({
  title,
  children,
}: HomeownerCrmWorkspaceProps) {
  const { profile, createQuote, updateQuote, deleteQuote, updateProfile } =
    useHomeownerCrm();

  const [newQuoteOpen, setNewQuoteOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [editingQuote, setEditingQuote] =
    React.useState<HomeownerCrmQuote | null>(null);
  const [deletingQuote, setDeletingQuote] =
    React.useState<HomeownerCrmQuote | null>(null);

  const [newTitle, setNewTitle] = React.useState("");
  const [newMeta, setNewMeta] = React.useState("");
  const [newDesc, setNewDesc] = React.useState("");

  const [editTitle, setEditTitle] = React.useState("");
  const [editMeta, setEditMeta] = React.useState("");
  const [editDesc, setEditDesc] = React.useState("");

  const [profileName, setProfileName] = React.useState(profile.name);
  const [profileCity, setProfileCity] = React.useState(profile.city);
  const [profileEmail, setProfileEmail] = React.useState(profile.email);
  const [profilePhone, setProfilePhone] = React.useState(profile.phone);

  function openNewQuote() {
    setNewTitle("");
    setNewMeta("");
    setNewDesc("");
    setNewQuoteOpen(true);
  }

  function openEditQuote(quote: HomeownerCrmQuote) {
    setEditingQuote(quote);
    setEditTitle(quote.title);
    setEditMeta(quote.meta);
    setEditDesc(quote.desc);
  }

  function openProfile() {
    setProfileName(profile.name);
    setProfileCity(profile.city);
    setProfileEmail(profile.email);
    setProfilePhone(profile.phone);
    setProfileOpen(true);
  }

  return (
    <>
      <HomeownerCrmCommandBar
        title={title}
        onEditProfile={openProfile}
        onNewQuote={openNewQuote}
      />
      {children({
        openEditQuote,
        openDeleteQuote: setDeletingQuote,
      })}

      <HomeownerCrmModal
        open={newQuoteOpen}
        title="Create New Quote"
        titleId="new-quote-title"
        onClose={() => setNewQuoteOpen(false)}
      >
        <HomeownerCrmQuoteForm
          title={newTitle}
          meta={newMeta}
          desc={newDesc}
          submitLabel="Save Quote"
          titlePlaceholder="e.g., Gràcia Loft Remodel"
          metaPlaceholder="e.g., ₹35,000 – ₹50,000 · 8 Weeks"
          onTitleChange={setNewTitle}
          onMetaChange={setNewMeta}
          onDescChange={setNewDesc}
          onCancel={() => setNewQuoteOpen(false)}
          onSubmit={() => {
            if (!newTitle.trim() || !newMeta.trim()) return;
            createQuote({ title: newTitle, meta: newMeta, desc: newDesc });
            setNewQuoteOpen(false);
            toast.success("Quote saved to your pipeline.");
          }}
        />
      </HomeownerCrmModal>

      <HomeownerCrmModal
        open={editingQuote != null}
        title="Edit Saved Quote"
        titleId="edit-quote-title"
        onClose={() => setEditingQuote(null)}
      >
        <HomeownerCrmQuoteForm
          title={editTitle}
          meta={editMeta}
          desc={editDesc}
          submitLabel="Save Changes"
          onTitleChange={setEditTitle}
          onMetaChange={setEditMeta}
          onDescChange={setEditDesc}
          onCancel={() => setEditingQuote(null)}
          onSubmit={() => {
            if (!editingQuote || !editTitle.trim() || !editMeta.trim()) return;
            updateQuote(editingQuote.id, {
              title: editTitle,
              meta: editMeta,
              desc: editDesc,
            });
            setEditingQuote(null);
            toast.success("Quote updated.");
          }}
        />
      </HomeownerCrmModal>

      <HomeownerCrmModal
        open={deletingQuote != null}
        title="Delete Saved Quote?"
        titleId="delete-quote-title"
        onClose={() => setDeletingQuote(null)}
        className="max-w-md"
        icon={<Icon icon={Trash} size="lg" className="text-destructive" />}
      >
        <p className="font-sans text-sm leading-5 text-pretty text-muted-foreground">
          {deletingQuote
            ? `Are you sure you want to delete "${deletingQuote.title}"? Associated studio responses will be archived.`
            : "Are you sure you want to remove this saved quote? Associated studio responses will be archived."}
        </p>
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setDeletingQuote(null)}
          >
            Keep Quote
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => {
              if (!deletingQuote) return;
              deleteQuote(deletingQuote.id);
              setDeletingQuote(null);
              toast.success("Quote deleted.");
            }}
          >
            Delete Quote
          </Button>
        </div>
      </HomeownerCrmModal>

      <HomeownerCrmModal
        open={profileOpen}
        title="Update Client Profile"
        titleId="profile-modal-title"
        onClose={() => setProfileOpen(false)}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            updateProfile({
              ...profile,
              ...splitHomeownerCrmName(profileName),
              name: profileName,
              city: profileCity,
              email: profileEmail,
              phone: profilePhone,
            });
            setProfileOpen(false);
            toast.success("Profile updated.");
          }}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Full Name"
              value={profileName}
              required
              onChange={(event) => setProfileName(event.target.value)}
            />
            <Input
              label="City"
              value={profileCity}
              required
              onChange={(event) => setProfileCity(event.target.value)}
            />
          </div>
          <Input
            label="Email"
            type="email"
            value={profileEmail}
            required
            onChange={(event) => setProfileEmail(event.target.value)}
          />
          <Input
            label="Phone"
            type="tel"
            value={profilePhone}
            required
            onChange={(event) => setProfilePhone(event.target.value)}
          />
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setProfileOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Profile
            </Button>
          </div>
        </form>
      </HomeownerCrmModal>
    </>
  );
}

HomeownerCrmWorkspace.displayName = "HomeownerCrmWorkspace";

export { HomeownerCrmWorkspace };
