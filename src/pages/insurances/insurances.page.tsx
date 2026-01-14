import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import type { Insurance } from "./insurances.interface";

const mockInsurances: Insurance[] = [
  {
    id: "1",
    policy: "POL-001",
    name: "Health Insurance",
    renewDate: "2024-12-31",
    type: "yearly",
    status: "Created",
  },
  {
    id: "2",
    policy: "POL-002",
    name: "Car Insurance",
    renewDate: "2024-06-15",
    type: "monthly",
    status: "Processing",
  },
  {
    id: "3",
    policy: "POL-003",
    name: "Home Insurance",
    renewDate: "2024-08-20",
    type: "yearly",
    status: "Ready",
  },
  {
    id: "4",
    policy: "POL-004",
    name: "Travel Insurance",
    renewDate: "2024-11-10",
    type: "monthly",
    status: "Created",
  },
];

const StatusIndicator = ({ status }: { status: Insurance["status"] }) => {
  switch (status) {
    case "Created":
      return (
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-sm text-muted-foreground">Uploaded</span>
        </div>
      );
    case "Processing":
      return (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-orange-300 border-t-orange-500 animate-spin" />
          <span className="text-sm text-muted-foreground">Processing</span>
        </div>
      );
    case "Ready":
      return (
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm text-muted-foreground">Ready</span>
        </div>
      );
  }
};

const InsuracePage = () => {
  return (
    <div className="flex justify-center p-4">
      <div className="w-full max-w-5xl space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Insurances</h1>
          <Button className="cursor-pointer">
            <Upload className="mr-2 h-4 w-4" />
            Upload Insurance
          </Button>
        </div>
        <div className="bg-card text-card-foreground rounded-xl border shadow-sm">
          <div className="overflow-x-auto">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="px-6 py-3 text-left text-sm font-semibold">
                  Policy
                </TableHead>
                <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Name
                </TableHead>
                <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Renew Date
                </TableHead>
                <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Type
                </TableHead>
                <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInsurances.map((insurance) => (
                <TableRow
                  key={insurance.id}
                  className="hover:bg-muted/50 border-b transition-colors"
                >
                  <TableCell className="px-6 py-4 text-sm font-medium">
                    {insurance.policy}
                  </TableCell>
                  <TableCell className="px-6 py-4 text-sm text-muted-foreground">
                    {insurance.name}
                  </TableCell>
                  <TableCell className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(insurance.renewDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="px-6 py-4 text-sm">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary capitalize">
                      {insurance.type}
                    </span>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <StatusIndicator status={insurance.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        </div>
      </div>
    </div>
  );
};

export default InsuracePage;
