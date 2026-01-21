"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Download, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Player {
  id: string;
  name: string;
  father_name: string;
  email: string;
  mobile: string;
  address: string;
  payment_status: string;
  payment_id: string | null;
  created_at: string;
  states: { name: string } | null;
  districts: { name: string } | null;
}

interface State {
  id: string;
  name: string;
}

interface PlayersTableProps {
  players: Player[];
  states: State[] | null;
  isGeneralSecretary: boolean;
}

export function PlayersTable({
  players,
  states,
  isGeneralSecretary,
}: PlayersTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState<string>("all");

  const filteredPlayers = players.filter((player) => {
    const matchesSearch =
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.mobile.includes(searchQuery);

    const matchesState =
      selectedState === "all" || player.states?.name === selectedState;

    return matchesSearch && matchesState;
  });

  const exportToCSV = () => {
    const headers = [
      "Name",
      "Father's Name",
      "Email",
      "Mobile",
      "State",
      "District",
      "Address",
      "Payment Status",
      "Registration Date",
    ];

    const rows = filteredPlayers.map((player) => [
      player.name,
      player.father_name,
      player.email,
      player.mobile,
      player.states?.name || "",
      player.districts?.name || "",
      player.address.replace(/,/g, " "),
      player.payment_status,
      new Date(player.created_at).toLocaleDateString("en-IN"),
    ]);

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join(
      "\n"
    );

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `players_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            {filteredPlayers.length} Players
          </CardTitle>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search players..."
                className="pl-9 w-full sm:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {isGeneralSecretary && states && (
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All States</SelectItem>
                  {states.map((state) => (
                    <SelectItem key={state.id} value={state.name}>
                      {state.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Button variant="outline" onClick={exportToCSV}>
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>{"Father's Name"}</TableHead>
                <TableHead>Contact</TableHead>
                {isGeneralSecretary && <TableHead>State</TableHead>}
                <TableHead>District</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Registered</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPlayers.length > 0 ? (
                filteredPlayers.map((player) => (
                  <TableRow key={player.id}>
                    <TableCell className="font-medium">{player.name}</TableCell>
                    <TableCell>{player.father_name}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{player.email}</p>
                        <p className="text-muted-foreground">{player.mobile}</p>
                      </div>
                    </TableCell>
                    {isGeneralSecretary && (
                      <TableCell>{player.states?.name}</TableCell>
                    )}
                    <TableCell>{player.districts?.name}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          player.payment_status === "completed"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {player.payment_status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(player.created_at).toLocaleDateString("en-IN")}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={isGeneralSecretary ? 7 : 6}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No players found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
