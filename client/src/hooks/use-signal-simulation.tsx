import { useState, useEffect, useCallback } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface SimulationStatus {
  isActive: boolean;
  signalsGenerated: number;
  maxSignals: number;
  nextSignalIn: string;
  availableAccounts: number;
  availableContacts: number;
}

interface SimulationResponse {
  success: boolean;
  message: string;
}

export function useSignalSimulation() {
  const [isPolling, setIsPolling] = useState(false);
  const [lastSignalCount, setLastSignalCount] = useState(0);
  const { toast } = useToast();

  // Get simulation status
  const { data: status, refetch: refetchStatus } = useQuery<SimulationStatus>({
    queryKey: ["/api/signals/simulate/status"],
    queryFn: async () => {
      const response = await fetch("/api/signals/simulate/status");
      if (!response.ok) throw new Error("Failed to fetch simulation status");
      return response.json();
    },
    refetchInterval: isPolling ? 3000 : false, // Poll every 3 seconds when active
  });

  // Start simulation mutation
  const startSimulationMutation = useMutation({
    mutationFn: async (): Promise<SimulationResponse> => {
      const response = await fetch("/api/signals/simulate/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to start simulation");
      return response.json();
    },
    onSuccess: (data) => {
      if (data.success) {
        setIsPolling(true);
        setLastSignalCount(0);
        toast({
          title: "Simulação iniciada",
          description: "Novos sinais serão gerados automaticamente.",
        });
        refetchStatus();
      } else {
        toast({
          title: "Erro ao iniciar simulação",
          description: data.message,
          variant: "destructive",
        });
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao iniciar simulação",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Stop simulation mutation
  const stopSimulationMutation = useMutation({
    mutationFn: async (): Promise<SimulationResponse> => {
      const response = await fetch("/api/signals/simulate/stop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to stop simulation");
      return response.json();
    },
    onSuccess: (data) => {
      setIsPolling(false);
      toast({
        title: "Simulação parada",
        description: data.message,
      });
      refetchStatus();
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao parar simulação",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Toggle simulation
  const toggleSimulation = useCallback(() => {
    if (status?.isActive) {
      stopSimulationMutation.mutate();
    } else {
      startSimulationMutation.mutate();
    }
  }, [status?.isActive, startSimulationMutation, stopSimulationMutation]);

  // Auto-start simulation when component mounts
  const autoStartSimulation = useCallback(() => {
    if (!status?.isActive && status?.availableAccounts && status.availableAccounts > 0) {
      // Delay auto-start by 3-5 seconds for better UX
      const delay = Math.floor(Math.random() * 2000) + 3000;
      setTimeout(() => {
        startSimulationMutation.mutate();
      }, delay);
    }
  }, [status, startSimulationMutation]);

  // Monitor signal count changes and show notifications
  useEffect(() => {
    if (status?.signalsGenerated && status.signalsGenerated > lastSignalCount) {
      const newSignals = status.signalsGenerated - lastSignalCount;
      if (lastSignalCount > 0) { // Avoid notification on first load
        toast({
          title: `${newSignals} novo${newSignals > 1 ? "s" : ""} sinal${newSignals > 1 ? "is" : ""}`,
          description: "A lista foi atualizada automaticamente.",
        });
        
        // Invalidate signals query to refresh the list
        queryClient.invalidateQueries({ queryKey: ["/api/signals"] });
      }
      setLastSignalCount(status.signalsGenerated);
    }
  }, [status?.signalsGenerated, lastSignalCount, toast]);

  // Update polling state based on simulation status
  useEffect(() => {
    if (status?.isActive && !isPolling) {
      setIsPolling(true);
    } else if (!status?.isActive && isPolling) {
      setIsPolling(false);
    }
  }, [status?.isActive, isPolling]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (status?.isActive) {
        stopSimulationMutation.mutate();
      }
    };
  }, []);

  return {
    // Status
    isActive: status?.isActive || false,
    signalsGenerated: status?.signalsGenerated || 0,
    maxSignals: status?.maxSignals || 50,
    availableAccounts: status?.availableAccounts || 0,
    availableContacts: status?.availableContacts || 0,
    isPolling,
    
    // Actions
    toggleSimulation,
    autoStartSimulation,
    
    // Loading states
    isStarting: startSimulationMutation.isPending,
    isStopping: stopSimulationMutation.isPending,
    
    // Progress
    progress: status ? Math.round((status.signalsGenerated / status.maxSignals) * 100) : 0,
    
    // Status text
    statusText: status?.isActive 
      ? `Ativo (${status.signalsGenerated}/${status.maxSignals})`
      : "Inativo",
  };
}