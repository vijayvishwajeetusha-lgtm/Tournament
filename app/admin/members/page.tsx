"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Plus, Trash2, Users, Edit, User } from "lucide-react";

interface Member {
  id: string;
  name: string;
  designation: string;
  photo_url: string | null;
  state_id: string | null;
  display_order: number;
  is_national: boolean;
  states?: { name: string } | null;
}

interface State {
  id: string;
  name: string;
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    photoUrl: "",
    stateId: "",
    displayOrder: 0,
    isNational: true,
  });

  useEffect(() => {
    fetchMembers();
    fetchStates();
  }, []);

  const fetchMembers = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("association_members")
      .select("*, states(name)")
      .order("is_national", { ascending: false })
      .order("display_order", { ascending: true });

    if (data) {
      setMembers(data);
    }
  };

  const fetchStates = async () => {
    const supabase = createClient();
    const { data } = await supabase.from("states").select("*").order("name");

    if (data) {
      setStates(data);
    }
  };

  const handleOpenDialog = (member?: Member) => {
    if (member) {
      setEditingMember(member);
      setFormData({
        name: member.name,
        designation: member.designation,
        photoUrl: member.photo_url || "",
        stateId: member.state_id || "",
        displayOrder: member.display_order,
        isNational: member.is_national,
      });
    } else {
      setEditingMember(null);
      setFormData({
        name: "",
        designation: "",
        photoUrl: "",
        stateId: "",
        displayOrder: 0,
        isNational: true,
      });
    }
    setIsOpen(true);
  };

  const handleSaveMember = async () => {
    if (!formData.name || !formData.designation) {
      alert("Please fill in required fields");
      return;
    }

    setIsLoading(true);
    const supabase = createClient();

    try {
      const memberData = {
        name: formData.name,
        designation: formData.designation,
        photo_url: formData.photoUrl || null,
        state_id: formData.isNational ? null : formData.stateId || null,
        display_order: formData.displayOrder,
        is_national: formData.isNational,
      };

      if (editingMember) {
        await supabase
          .from("association_members")
          .update(memberData)
          .eq("id", editingMember.id);
      } else {
        await supabase.from("association_members").insert(memberData);
      }

      setIsOpen(false);
      fetchMembers();
    } catch (error) {
      console.error("Error saving member:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    const supabase = createClient();
    await supabase.from("association_members").delete().eq("id", id);
    fetchMembers();
  };

  const nationalMembers = members.filter((m) => m.is_national);
  const stateMembers = members.filter((m) => !m.is_national);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Association Members</h1>
        <p className="text-muted-foreground">
          Manage national and state level office bearers
        </p>
      </div>

      <div className="flex justify-end mb-6">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingMember ? "Edit Member" : "Add New Member"}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="designation">Designation *</Label>
                <Input
                  id="designation"
                  placeholder="e.g., President, Secretary"
                  value={formData.designation}
                  onChange={(e) =>
                    setFormData({ ...formData, designation: e.target.value })
                  }
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="photoUrl">Photo URL</Label>
                <Input
                  id="photoUrl"
                  placeholder="https://example.com/photo.jpg"
                  value={formData.photoUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, photoUrl: e.target.value })
                  }
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="displayOrder">Display Order</Label>
                <Input
                  id="displayOrder"
                  type="number"
                  value={formData.displayOrder}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      displayOrder: parseInt(e.target.value) || 0,
                    })
                  }
                  disabled={isLoading}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="isNational">National Level Member</Label>
                <Switch
                  id="isNational"
                  checked={formData.isNational}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, isNational: checked })
                  }
                  disabled={isLoading}
                />
              </div>

              {!formData.isNational && (
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Select
                    value={formData.stateId}
                    onValueChange={(value) =>
                      setFormData({ ...formData, stateId: value })
                    }
                    disabled={isLoading}
                  >
                    <SelectTrigger id="state">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {states.map((state) => (
                        <SelectItem key={state.id} value={state.id}>
                          {state.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button onClick={handleSaveMember} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Member"
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-6">
        {/* National Members */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              National Office Bearers
            </CardTitle>
          </CardHeader>
          <CardContent>
            {nationalMembers.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {nationalMembers.map((member) => (
                  <div
                    key={member.id}
                    className="bg-muted rounded-lg p-4 text-center group relative"
                  >
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleOpenDialog(member)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Member</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete {member.name}?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteMember(member.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                    <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-3 overflow-hidden flex items-center justify-center">
                      {member.photo_url ? (
                        <img
                          src={member.photo_url || "/placeholder.svg"}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="h-10 w-10 text-primary" />
                      )}
                    </div>
                    <h4 className="font-semibold text-sm">{member.name}</h4>
                    <p className="text-xs text-primary">{member.designation}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center py-8 text-muted-foreground">
                No national members added
              </p>
            )}
          </CardContent>
        </Card>

        {/* State Members */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              State Office Bearers
            </CardTitle>
          </CardHeader>
          <CardContent>
            {stateMembers.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {stateMembers.map((member) => (
                  <div
                    key={member.id}
                    className="bg-muted rounded-lg p-4 text-center group relative"
                  >
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleOpenDialog(member)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Member</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete {member.name}?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteMember(member.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                    <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-3 overflow-hidden flex items-center justify-center">
                      {member.photo_url ? (
                        <img
                          src={member.photo_url || "/placeholder.svg"}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="h-10 w-10 text-primary" />
                      )}
                    </div>
                    <h4 className="font-semibold text-sm">{member.name}</h4>
                    <p className="text-xs text-primary">{member.designation}</p>
                    {member.states?.name && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {member.states.name}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center py-8 text-muted-foreground">
                No state members added
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
