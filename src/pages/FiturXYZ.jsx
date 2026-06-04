import { Button } from "@/components/ui/button";
import PageHeader from "../components/PageHeader";
import { useState } from "react";
import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";

export default function FiturXYZ() {
  return (
    <div id="dashboard-container">
      <PageHeader title="Dashboard" />

      <p>Ini halaman Fitur XYZ</p>

      <Button>Simpan</Button>
      <Button variant="secondary">Simpan</Button>
      <Button variant="success">Simpan</Button>
      <Button variant="danger">Simpan</Button>
      <Button variant="warning">Simpan</Button>
      <Button variant="outline">Simpan</Button>
      <Button variant="ghost">Simpan</Button>

    <div className="mt-6">
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>Card Action</CardAction>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
    </div>

      <div className="mt-6">
      <Badge>Badge</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
    </div>
    
  );
}
