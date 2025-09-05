'use client';

import { useState } from 'react';
import { InputWithLabel } from './InputWithLabel';
import { BaseButtonLink } from './BaseButtonLink';
import { MapPin, Package, DollarSign } from 'lucide-react';

interface CreateBountyFormData {
  pickupLocation: string;
  deliveryLocation: string;
  itemDescription: string;
  rewardAmount: string;
  additionalNotes: string;
}

interface CreateBountyFormProps {
  onSubmit: (data: CreateBountyFormData) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
}

export function CreateBountyForm({ onSubmit, onCancel, isSubmitting = false }: CreateBountyFormProps) {
  const [formData, setFormData] = useState<CreateBountyFormData>({
    pickupLocation: '',
    deliveryLocation: '',
    itemDescription: '',
    rewardAmount: '',
    additionalNotes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const updateField = (field: keyof CreateBountyFormData) => (value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isValid = formData.pickupLocation && 
                  formData.deliveryLocation && 
                  formData.itemDescription && 
                  formData.rewardAmount && 
                  parseFloat(formData.rewardAmount) > 0;

  return (
    <div className="glass-card p-6 rounded-lg">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
          <Package className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Create New Bounty</h2>
          <p className="text-gray-300 text-sm">Post a delivery request for the community</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Pickup Location */}
        <div className="flex items-start space-x-3">
          <MapPin className="w-5 h-5 text-blue-400 mt-3" />
          <div className="flex-1">
            <InputWithLabel
              label="Pickup Location"
              placeholder="Enter pickup address..."
              value={formData.pickupLocation}
              onChange={updateField('pickupLocation')}
              required
            />
          </div>
        </div>

        {/* Delivery Location */}
        <div className="flex items-start space-x-3">
          <MapPin className="w-5 h-5 text-purple-400 mt-3" />
          <div className="flex-1">
            <InputWithLabel
              label="Delivery Location"
              placeholder="Enter delivery address..."
              value={formData.deliveryLocation}
              onChange={updateField('deliveryLocation')}
              required
            />
          </div>
        </div>

        {/* Item Description */}
        <div className="flex items-start space-x-3">
          <Package className="w-5 h-5 text-green-400 mt-3" />
          <div className="flex-1">
            <InputWithLabel
              label="Item Description"
              placeholder="What needs to be delivered?"
              value={formData.itemDescription}
              onChange={updateField('itemDescription')}
              required
            />
          </div>
        </div>

        {/* Reward Amount */}
        <div className="flex items-start space-x-3">
          <DollarSign className="w-5 h-5 text-yellow-400 mt-3" />
          <div className="flex-1">
            <InputWithLabel
              label="Reward Amount (USD)"
              variant="number"
              placeholder="0.00"
              value={formData.rewardAmount}
              onChange={updateField('rewardAmount')}
              required
            />
          </div>
        </div>

        {/* Additional Notes */}
        <InputWithLabel
          label="Additional Notes (Optional)"
          variant="textarea"
          placeholder="Any special instructions or details..."
          value={formData.additionalNotes}
          onChange={updateField('additionalNotes')}
        />

        {/* Actions */}
        <div className="flex space-x-3 pt-4">
          {onCancel && (
            <BaseButtonLink
              variant="secondary"
              onClick={onCancel}
              disabled={isSubmitting}
              className="flex-1"
            >
              Cancel
            </BaseButtonLink>
          )}
          <BaseButtonLink
            type="submit"
            variant="primary"
            disabled={!isValid || isSubmitting}
            className="flex-1"
          >
            {isSubmitting ? 'Creating...' : 'Create Bounty'}
          </BaseButtonLink>
        </div>
      </form>
    </div>
  );
}
