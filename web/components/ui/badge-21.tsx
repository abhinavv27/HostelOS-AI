import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

export interface Badge21Props extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Badge21 = ({ children, className, ...props }: Badge21Props) => {
  return (
    <Badge className={cn("rounded-sm border-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 [background-size:105%] bg-center text-white", className)} {...props}>
      {children}
    </Badge>
  );
};

export default Badge21;

