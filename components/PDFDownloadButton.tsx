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
          className={`flex items-center gap-2 rounded-full border-2 border-blue-400 bg-[#11141c] font-semibold text-blue-400 transition-none hover:bg-[#191e29] ${isMobile ? 'w-full px-4 py-2.5 text-sm' : 'px-6 py-4 text-sm'}`}
        >
          <Download className="w-5 h-5" />
          Download Resume
        </Button>
      )}
    </PDFDownloadLink>
  );
} 