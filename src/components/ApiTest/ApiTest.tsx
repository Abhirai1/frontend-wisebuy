import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const ApiTest = () => {
  const [testResult, setTestResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const testApi = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        "https://backend-wisebuy.onrender.com/api/v1/comparison/test"
      );
      const data = await response.json();
      setTestResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error}`);
    }
    setIsLoading(false);
  };

  const testComparison = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        "https://backend-wisebuy.onrender.com/api/v1/comparison/compare",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product1: "iPhone 15",
            product2: "Samsung Galaxy S24",
            useDummyData: true,
          }),
        }
      );
      const data = await response.json();
      setTestResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error}`);
    }
    setIsLoading(false);
  };

  return (
    <Card className="m-4">
      <CardHeader>
        <CardTitle>API Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={testApi} disabled={isLoading}>
            Test API Connection
          </Button>
          <Button onClick={testComparison} disabled={isLoading}>
            Test Comparison
          </Button>
        </div>
        {testResult && (
          <pre className="bg-gray-100 p-4 rounded text-xs overflow-auto max-h-96">
            {testResult}
          </pre>
        )}
      </CardContent>
    </Card>
  );
};

export default ApiTest;
