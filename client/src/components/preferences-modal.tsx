import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface PreferencesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PreferencesModal({ open, onOpenChange }: PreferencesModalProps) {
  const [preferences, setPreferences] = useState({
    email: true,
    sms: false,
    linkedin: true,
  });

  const handleSave = () => {
    // Here you would save the preferences to the backend
    console.log("Saving preferences:", preferences);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" data-testid="modal-preferences">
        <DialogHeader>
          <DialogTitle>Centro de Preferências</DialogTitle>
          <DialogDescription>
            Gerencie suas preferências de comunicação
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email-preference" className="font-medium">
                Email Marketing
              </Label>
              <p className="text-sm text-muted-foreground">
                Receber emails sobre eventos e oportunidades
              </p>
            </div>
            <Switch
              id="email-preference"
              checked={preferences.email}
              onCheckedChange={(checked) =>
                setPreferences(prev => ({ ...prev, email: checked }))
              }
              data-testid="switch-email-preference"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="sms-preference" className="font-medium">
                SMS
              </Label>
              <p className="text-sm text-muted-foreground">
                Receber mensagens de texto sobre eventos urgentes
              </p>
            </div>
            <Switch
              id="sms-preference"
              checked={preferences.sms}
              onCheckedChange={(checked) =>
                setPreferences(prev => ({ ...prev, sms: checked }))
              }
              data-testid="switch-sms-preference"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="linkedin-preference" className="font-medium">
                LinkedIn
              </Label>
              <p className="text-sm text-muted-foreground">
                Receber mensagens via LinkedIn sobre networking
              </p>
            </div>
            <Switch
              id="linkedin-preference"
              checked={preferences.linkedin}
              onCheckedChange={(checked) =>
                setPreferences(prev => ({ ...prev, linkedin: checked }))
              }
              data-testid="switch-linkedin-preference"
            />
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            data-testid="button-cancel-preferences"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            className="ml-yellow text-black hover:opacity-90"
            data-testid="button-save-preferences"
          >
            Salvar Preferências
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
