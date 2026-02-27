import React, { useState } from 'react';

export interface EmployeeFormData {
  id?: string;
  name: string;
  position: string;
  team: string;
  phone: string;
  email: string;
  salary: number;
  status: 'active' | 'on-vacation' | 'on-sick-leave' | 'inactive';
}

interface EmployeeFormProps {
  initialData?: EmployeeFormData;
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isEdit = false
}) => {
  const [formData, setFormData] = useState<EmployeeFormData>(
    initialData || {
      name: '',
      position: '',
      team: '',
      phone: '',
      email: '',
      salary: 0,
      status: 'active'
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: keyof EmployeeFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">ФИО сотрудника *</label>
        <input
          type="text"
          className="form-input"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="Иванов Иван Иванович"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Должность *</label>
        <select
          className="form-select"
          value={formData.position}
          onChange={(e) => handleChange('position', e.target.value)}
          required
        >
          <option value="">Выберите должность</option>
          <option value="Швея">Швея</option>
          <option value="Бригадир">Бригадир</option>
          <option value="Раскройщик">Раскройщик</option>
          <option value="Контролер ОТК">Контролер ОТК</option>
          <option value="Закройщик">Закройщик</option>
          <option value="Упаковщик">Упаковщик</option>
          <option value="Мастер">Мастер</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Бригада / Цех *</label>
        <select
          className="form-select"
          value={formData.team}
          onChange={(e) => handleChange('team', e.target.value)}
          required
        >
          <option value="">Выберите бригаду</option>
          <option value="Бригада №1">Бригада №1</option>
          <option value="Бригада №2">Бригада №2</option>
          <option value="Бригада №3">Бригада №3</option>
          <option value="Бригада №4">Бригада №4</option>
          <option value="Бригада №5">Бригада №5</option>
          <option value="Цех раскроя">Цех раскроя</option>
          <option value="ОТК">ОТК</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Телефон</label>
        <input
          type="tel"
          className="form-input"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="+7 (___) ___-__-__"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-input"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="email@example.com"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Заработная плата (₸)</label>
        <input
          type="number"
          className="form-input"
          value={formData.salary}
          onChange={(e) => handleChange('salary', parseInt(e.target.value) || 0)}
          placeholder="0"
          min="0"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Статус</label>
        <select
          className="form-select"
          value={formData.status}
          onChange={(e) => handleChange('status', e.target.value)}
        >
          <option value="active">Активен</option>
          <option value="on-vacation">В отпуске</option>
          <option value="on-sick-leave">На больничном</option>
          <option value="inactive">Уволен</option>
        </select>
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
          {isEdit ? 'Сохранить' : 'Добавить'}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;