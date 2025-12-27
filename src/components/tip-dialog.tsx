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
} from '@/components/ui/alert-dialog';
import { Lightbulb } from 'lucide-react';

export function AlertDialogDemo({ definition }: { definition: string }) {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Lightbulb className="text-amber-400 rounded-md" />
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Definição</AlertDialogTitle>
                    <AlertDialogDescription>
                        {definition}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction className="button_action">
                        Continue
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
