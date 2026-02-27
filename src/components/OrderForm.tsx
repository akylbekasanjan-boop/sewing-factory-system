import React, { useState } from 'react';

export interface OrderFormData {
  id?: string;
  client: string;
  model: string;
  quantity: number;
  deadline: string;
  status: 'cutting' | 'sewing' | 'qc' | 'completed' | 'pending';
  cost: number;
  notes?: string;
}

interface OrderFormProps {
  initialData?: OrderFormData;
  onSubmit: (data: OrderFormData) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

const OrderForm: React.FC<OrderFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isEdit = false
}) => {
  const [formData, setFormData] = useState<OrderFormData>(
    initialData || {
      client: '',
      model: '',
      quantity: 0,
      deadline: '',
      status: 'pending',
      cost: 0,
      notes: ''
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: keyof OrderFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Клиент *</label>
        <input
          type="text"
          className="form-input"
          value={formData.client}
          onChange={(e) => handleChange('client', e.target.value)}
          placeholder="ООО 'Компания'"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Изделие / Модель *</label>
        <input
          type="text"
          className="form-input"
          value={formData.model}
          onChange={(e) => handleChange('model', e.target.value)}
          placeholder="Куртка зимняя, модель M-2024"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Количество (шт) *</label>
        <input
          type="number"
          className="form-input"
          value={formData.quantity}
          onChange={(e) => handleChange('quantity', parseInt(e.target.value) || 0)}
          placeholder="0"
          min="1"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Срок выполнения *</label>
        <input
          type="date"
          className="form-input"
          value={formData.deadline}
          onChange={(e) => handleChange('deadline', e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Статус</label>
        <select
          className="form-select"
          value={formData.status}
          onChange={(e) => handleChange('status', e.target.value)}
        >
          <option value="pending">Ожидает</option>
          <option value="cutting">Раскрой</option>
          <option value="sewing">Пошив</option>
          <option value="qc">ОТК</option>
          <option value="completed">Выполнен</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Себестоимость (₸)</label>
        <input
          type="number"
          className="form-input"
          value={formData.cost}
          onChange={(e) => handleChange('cost', parseInt(e.target.value) || 0)}
          placeholder="0"
          min="0"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Примечания</label>
        <textarea
          className="form-textarea"
          value={formData.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Дополнительная информация по заказу..."
          rows={3}
        />
      </div>

      <div className="modal-footer">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
        >
          Отмена
        </button>
        <button type="submit" className="btn btn-primary">
          {isEdit ? 'Сохранить' : 'Создать заказ'}
        </button>
      </div>
    </form>
  );
};

export default OrderForm;