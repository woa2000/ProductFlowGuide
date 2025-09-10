import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Contact } from "@shared/schema";

interface DeduplicationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingContact: Contact;
  newContactData: Partial<Contact>;
  onKeepSeparate: () => void;
  onMerge: () => void;
}

export function DeduplicationModal({
  open,
  onOpenChange,
  existingContact,
  newContactData,
  onKeepSeparate,
  onMerge,
}: DeduplicationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl" data-testid="modal-deduplication">
        <DialogHeader>
          <DialogTitle>Contato Duplicado Detectado</DialogTitle>
          <DialogDescription>
            Encontramos um contato similar. Escolha como proceder:
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="border border-border rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-3">Contato Existente</h4>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">Nome:</span>
                <span className="ml-2 text-foreground">{existingContact.name}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Email:</span>
                <span className="ml-2 text-foreground">{existingContact.email}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Telefone:</span>
                <span className="ml-2 text-foreground">{existingContact.phone || "N/A"}</span>
              </div>
              <div>
                <span className="text-muted-foreground">LinkedIn:</span>
                <span className="ml-2 text-primary">{existingContact.linkedin || "N/A"}</span>
              </div>
            </div>
          </div>
          
          <div className="border border-border rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-3">Novo Contato</h4>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">Nome:</span>
                <span className="ml-2 text-foreground">{newContactData.name}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Email:</span>
                <span className="ml-2 text-foreground">{newContactData.email}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Telefone:</span>
                <span className="ml-2 text-foreground">{newContactData.phone || "N/A"}</span>
              </div>
              <div>
                <span className="text-muted-foreground">LinkedIn:</span>
                <span className="ml-2 text-primary">{newContactData.linkedin || "N/A"}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            data-testid="button-cancel-deduplication"
          >
            Cancelar
          </Button>
          <Button
            variant="secondary"
            onClick={onKeepSeparate}
            data-testid="button-keep-separate"
          >
            Manter Separados
          </Button>
          <Button
            onClick={onMerge}
            className="ml-yellow text-black hover:opacity-90"
            data-testid="button-merge-contacts"
          >
            Mesclar Dados
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
