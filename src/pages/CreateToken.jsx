import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import { Modal } from '../components/ui/Modal';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Coins, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export function CreateToken() {
  const [currentStep, setCurrentStep] = useState('configure');
  const [isDeploying, setIsDeploying] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const [tokenConfig, setTokenConfig] = useState({
    name: '',
    symbol: '',
    supply: '',
    decimals: '18',
    chain: 'polygon',
    description: '',
    website: '',
    logo: null,
  });

  const [deploymentStatus, setDeploymentStatus] = useState({
    step: '',
    completed: false,
    contractAddress: '',
    transactionHash: '',
  });

  const chains = [
    { id: 'polygon', name: 'Polygon', fee: '$2.50' },
    { id: 'bsc', name: 'BSC', fee: '$1.80' },
    { id: 'ethereum', name: 'Ethereum', fee: '$15.00' },
    { id: 'arbitrum', name: 'Arbitrum', fee: '$3.20' },
  ];

  const handleInputChange = (field, value) => {
    setTokenConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePayment = async () => {
    try {
      await createSession('$2.50');
      setPaid(true);
      setShowPaymentModal(false);
      handleDeploy();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleDeploy = async () => {
    if (!paid) {
      setShowPaymentModal(true);
      return;
    }

    setIsDeploying(true);
    setCurrentStep('deploying');
    
    try {
      // Simulate deployment steps
      setDeploymentStatus({ step: 'Preparing smart contract...', completed: false });
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setDeploymentStatus({ step: 'Deploying to blockchain...', completed: false });
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setDeploymentStatus({ step: 'Verifying contract...', completed: false });
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setDeploymentStatus({ 
        step: 'Deployment complete!', 
        completed: true,
        contractAddress: '0x1234567890123456789012345678901234567890',
        transactionHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'
      });
      
      setCurrentStep('completed');
    } catch (error) {
      console.error('Deployment failed:', error);
      alert('Deployment failed. Please try again.');
    } finally {
      setIsDeploying(false);
    }
  };

  const isConfigValid = tokenConfig.name && tokenConfig.symbol && tokenConfig.supply;

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Create Your Token</h1>
        <p className="text-text-secondary">
          Deploy your custom token with just a few clicks. No coding required.
        </p>
      </div>

      <Tabs value={currentStep} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="configure">Configure</TabsTrigger>
          <TabsTrigger value="deploying" disabled={!isConfigValid}>Deploy</TabsTrigger>
          <TabsTrigger value="completed" disabled={!deploymentStatus.completed}>Complete</TabsTrigger>
        </TabsList>

        <TabsContent value="configure">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold text-text-primary">Token Configuration</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Token Name"
                  placeholder="e.g., MyAwesome Token"
                  value={tokenConfig.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
                
                <Input
                  label="Token Symbol"
                  placeholder="e.g., MAT"
                  value={tokenConfig.symbol}
                  onChange={(e) => handleInputChange('symbol', e.target.value.toUpperCase())}
                />
                
                <Input
                  label="Total Supply"
                  type="number"
                  placeholder="e.g., 1000000"
                  value={tokenConfig.supply}
                  onChange={(e) => handleInputChange('supply', e.target.value)}
                />
                
                <Input
                  label="Decimals"
                  type="number"
                  value={tokenConfig.decimals}
                  onChange={(e) => handleInputChange('decimals', e.target.value)}
                />

                <div>
                  <label className="text-sm font-medium text-text-primary mb-2 block">
                    Blockchain
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {chains.map((chain) => (
                      <button
                        key={chain.id}
                        onClick={() => handleInputChange('chain', chain.id)}
                        className={`p-3 rounded-md border text-left transition-colors ${
                          tokenConfig.chain === chain.id
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-surface/20 hover:border-surface/40 text-text-secondary'
                        }`}
                      >
                        <div className="font-medium">{chain.name}</div>
                        <div className="text-sm opacity-75">{chain.fee}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold text-text-primary">Token Preview</h2>
              </CardHeader>
              <CardContent>
                <div className="bg-bg rounded-lg p-4 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                      <Coins className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">
                        {tokenConfig.name || 'Token Name'}
                      </h3>
                      <p className="text-text-secondary">
                        {tokenConfig.symbol || 'SYMBOL'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-text-secondary">Total Supply:</span>
                      <p className="font-medium text-text-primary">
                        {tokenConfig.supply ? Number(tokenConfig.supply).toLocaleString() : '0'}
                      </p>
                    </div>
                    <div>
                      <span className="text-text-secondary">Decimals:</span>
                      <p className="font-medium text-text-primary">{tokenConfig.decimals}</p>
                    </div>
                    <div>
                      <span className="text-text-secondary">Blockchain:</span>
                      <p className="font-medium text-text-primary capitalize">{tokenConfig.chain}</p>
                    </div>
                    <div>
                      <span className="text-text-secondary">Deployment Fee:</span>
                      <p className="font-medium text-text-primary">
                        {chains.find(c => c.id === tokenConfig.chain)?.fee || '$0.00'}
                      </p>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full mt-4" 
                  onClick={handleDeploy}
                  disabled={!isConfigValid}
                >
                  Deploy Token
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="deploying">
          <Card>
            <CardContent className="text-center py-12">
              <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-text-primary mb-2">
                Deploying Your Token
              </h2>
              <p className="text-text-secondary mb-4">{deploymentStatus.step}</p>
              <div className="w-full bg-bg rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-1000"
                  style={{ width: isDeploying ? '75%' : '100%' }}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed">
          <Card>
            <CardContent className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-text-primary mb-2">
                Token Deployed Successfully!
              </h2>
              <p className="text-text-secondary mb-6">
                Your token has been deployed to the blockchain and is ready for distribution.
              </p>
              
              <div className="bg-bg rounded-lg p-4 space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Contract Address:</span>
                  <span className="font-mono text-sm text-text-primary">
                    {deploymentStatus.contractAddress}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Transaction Hash:</span>
                  <span className="font-mono text-sm text-text-primary">
                    {deploymentStatus.transactionHash?.slice(0, 20)}...
                  </span>
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <Button asChild>
                  <a href={`/distribute?token=${deploymentStatus.contractAddress}`}>
                    Start Distribution
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="/projects">View in Projects</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Payment Modal */}
      <Modal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        title="Complete Payment"
      >
        <div className="space-y-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Deploy {tokenConfig.name || 'Token'}
            </h3>
            <p className="text-text-secondary">
              Complete payment to deploy your token to the {tokenConfig.chain} blockchain.
            </p>
          </div>

          <div className="bg-bg rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Deployment Fee:</span>
              <span className="text-xl font-bold text-text-primary">
                {chains.find(c => c.id === tokenConfig.chain)?.fee || '$0.00'}
              </span>
            </div>
          </div>

          <Button onClick={handlePayment} className="w-full">
            Pay with Crypto Wallet
          </Button>
        </div>
      </Modal>
    </div>
  );
}