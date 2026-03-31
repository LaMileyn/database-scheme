import { useInputKeyPressHandler } from '@/shared/hooks/use-input-key-press-handler';
import { useInputState } from '@/shared/hooks/use-input-state';
import { TextField } from '@/shared/ui-kit/text-field';
import { useEffect, useRef, useState } from 'react';

type TProps = {
  tableName: string;
};

export const TableName = ({ tableName }: TProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const editingName = useInputState(tableName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.select();
  }, [isEditing]);

  const startEditing = () => {
    editingName.setValue(tableName);
    setIsEditing(true);
  };

  const confirmEditing = () => {
    // TODO: call rename use-case
    setIsEditing(false);
  };

  const cancelEditing = () => {
    editingName.reset();
    setIsEditing(false);
  };

  const onKeyDown = useInputKeyPressHandler({
    Enter: confirmEditing,
    Escape: cancelEditing,
  });

  return (
    <>
      {isEditing ? (
        <TextField
          ref={inputRef}
          value={editingName.value}
          onChange={editingName.onChange}
          onBlur={confirmEditing}
          onKeyDown={onKeyDown}
          variant="ghost"
          size="sm"
          radius="sm"
          className="flex-1"
        />
      ) : (
        <span className="flex-1 truncate text-sm cursor-text" onDoubleClick={startEditing}>
          {tableName}
        </span>
      )}
    </>
  );
};
