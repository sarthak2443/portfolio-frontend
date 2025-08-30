import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import * as XLSX from 'xlsx';

const UploadContainer = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  margin-bottom: 24px;
`;

const UploadArea = styled.div<{ $isDragOver: boolean }>`
  border: 2px dashed ${props => props.$isDragOver ? '#2563eb' : '#d1d5db'};
  border-radius: 8px;
  padding: 40px;
  text-align: center;
  background-color: ${props => props.$isDragOver ? '#eff6ff' : '#f9fafb'};
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    border-color: #2563eb;
    background-color: #eff6ff;
  }
`;

const UploadText = styled.p`
  margin: 0;
  color: #6b7280;
  font-size: 16px;
`;

const FileInput = styled.input`
  display: none;
`;

const PreviewTable = styled.div`
  margin-top: 20px;
  max-height: 400px;
  overflow: auto;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
`;

const TableRow = styled.div<{ $isHeader?: boolean }>`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  border-bottom: 1px solid #f3f4f6;
  background-color: ${props => props.$isHeader ? '#f9fafb' : 'white'};

  &:last-child {
    border-bottom: none;
  }
`;

const TableCell = styled.div<{ $isHeader?: boolean }>`
  padding: 12px 8px;
  font-size: 14px;
  border-right: 1px solid #f3f4f6;
  font-weight: ${props => props.$isHeader ? '600' : '400'};
  color: ${props => props.$isHeader ? '#374151' : '#1f2937'};

  &:last-child {
    border-right: none;
  }
`;

const Button = styled.button`
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 16px;

  &:hover {
    background-color: #1d4ed8;
  }

  &:disabled {
    background-color: #9ca3af;
    cursor: not-allowed;
  }
`;

interface ExcelDataUploaderProps {
  onDataProcessed: (data: any[]) => void;
}

const ExcelDataUploader: React.FC<ExcelDataUploaderProps> = ({ onDataProcessed }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [excelData, setExcelData] = useState<any[]>([]);
  const [fileName, setFileName] = useState<string>('');

  const processExcelFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: 'array' });
      
      // Get the first sheet
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      
      // Convert to JSON
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
      
      setExcelData(jsonData as any[]);
      setFileName(file.name);
      console.log('Excel data processed:', jsonData);
    };
    reader.readAsArrayBuffer(file);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.includes('sheet') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
        processExcelFile(file);
      } else {
        alert('Please upload an Excel file (.xlsx or .xls)');
      }
    }
  }, [processExcelFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processExcelFile(files[0]);
    }
  }, [processExcelFile]);

  const handleUseData = useCallback(() => {
    if (excelData.length > 0) {
      onDataProcessed(excelData);
    }
  }, [excelData, onDataProcessed]);

  return (
    <UploadContainer>
      <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Upload Excel Data</h3>
      <p style={{ marginBottom: '16px', color: '#6b7280', fontSize: '14px' }}>
        Upload your "Front end Assignment Historical NAV Report.xlsx" file to replace the mock data with real portfolio statistics.
      </p>
      
      <UploadArea
        $isDragOver={isDragOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <UploadText>
          {fileName ? `File uploaded: ${fileName}` : 'Drag and drop your Excel file here, or click to browse'}
        </UploadText>
      </UploadArea>
      
      <FileInput
        id="file-input"
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileSelect}
      />

      {excelData.length > 0 && (
        <>
          <PreviewTable>
            {excelData.slice(0, 10).map((row, rowIndex) => (
              <TableRow key={rowIndex} $isHeader={rowIndex === 0}>
                {(row as any[]).map((cell, cellIndex) => (
                  <TableCell key={cellIndex} $isHeader={rowIndex === 0}>
                    {cell?.toString() || ''}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </PreviewTable>
          
          <Button onClick={handleUseData}>
            Use This Data in Portfolio
          </Button>
          
          <p style={{ marginTop: '8px', fontSize: '12px', color: '#6b7280' }}>
            Showing first 10 rows. Click "Use This Data" to integrate with your portfolio charts and tables.
          </p>
        </>
      )}
    </UploadContainer>
  );
};

export default ExcelDataUploader;
