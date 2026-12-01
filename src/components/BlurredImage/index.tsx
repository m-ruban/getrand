import React, { FC, ImgHTMLAttributes } from 'react';

import 'components/BlurredImage/blurredImage.less';

const BlurredImage: FC<ImgHTMLAttributes<HTMLImageElement>> = ({
    className,
    src,
    alt,
    loading,
    children,
    ...props
}) => (
    <div className="blurred-image">
        <img className="blurred-image-background" src={src} alt="" aria-hidden="true" loading={loading} />
        {children ?? (
            <img
                {...props}
                className={`blurred-image-foreground${className ? ` ${className}` : ''}`}
                src={src}
                alt={alt}
                loading={loading}
            />
        )}
    </div>
);

export default BlurredImage;
