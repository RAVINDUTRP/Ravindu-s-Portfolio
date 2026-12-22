"use client";
import { PDFDownloadLink } from '@react-pdf/renderer';
import CVDocument from './CVDocument';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { useIsMobile } from '@/components/ui/use-mobile';

export default function PDFDownloadButton() {
  const isMobile = useIsMobile();
  return (
    <PDFDownloadLink
      document={<CVDocument />}
      fileName="T.Ravindu_Piyumal_Thilakarathna_CV.pdf"
      style={{ textDecoration: 'none', width: isMobile ? '100%' : undefined }}
    >
      {() => (
        <Button
          variant={isMobile ? 'outline' : 'outline'}
          size={isMobile ? 'sm' : 'default'}
          className={`flex items-center justify-center gap-2 rounded-full border-2 border-blue-400/75 bg-blue-500/[0.08] font-semibold text-blue-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_24px_rgba(37,99,235,0.12)] backdrop-blur-xl transition-all duration-300 hover:bg-blue-500/[0.16] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_28px_rgba(37,99,235,0.24)] ${isMobile ? 'w-full px-4 py-2.5 text-sm' : 'w-[220px] px-6 py-4 text-sm'}`}
        >
          <Download className="w-5 h-5" />
          Download CV
        </Button>
      )}
    </PDFDownloadLink>
  );
} 